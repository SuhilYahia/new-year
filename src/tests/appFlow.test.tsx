import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('Complete interactive Arabic experience (fallback mode)', () => {
  it('renders Scene 01, walks through scenes, shows exact letter, and replays cleanly', async () => {
    render(<App />);

    // Scene 01 — The Awakening
    expect(
      screen.getByText('هناك هدايا لا تُشترى، ومشاعر لا تختصرها الكلمات...'),
    ).toBeInTheDocument();
    expect(screen.getByText('وهذه هديتي لأغلى إنسانة في حياتي.')).toBeInTheDocument();

    const startBtn = screen.getByRole('button', { name: /ابدئي الرحلة يا أمي/ });
    fireEvent.click(startBtn);

    // Scene 02 — Name Reveal
    await waitFor(
      () => {
        expect(screen.getByText('سعاد محمد حسن')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
    expect(screen.getByText('إلى أمي الغالية، إلى أجمل نعم الله في حياتي.')).toBeInTheDocument();

    // Jump straight to the personal letter via persistent accessible shortcut
    const letterShortcut = screen.getByRole('button', { name: /انتقلي للرسالة مباشرة/ });
    fireEvent.click(letterShortcut);

    await waitFor(
      () => {
        expect(screen.getByText('إلى أمي الغالية، سعاد محمد حسن')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );

    // Reveal all paragraphs immediately if progressive reveal is still running
    const showAllBtn = screen.queryByRole('button', { name: /إظهار الرسالة كاملة/ });
    if (showAllBtn) {
      fireEvent.click(showAllBtn);
    }

    await waitFor(
      () => {
        expect(
          screen.getByText('كل عام وأنتِ نبض قلبي، وبركة عمري، وأجمل نعم الله في حياتي.'),
        ).toBeInTheDocument();
        expect(screen.getByText('ابنكِ سهيل ❤️')).toBeInTheDocument();
      },
      { timeout: 3000 },
    );

    // Advance to Scene 07 — Finale
    const finaleBtn = screen.getByRole('button', { name: /إلى الختام والأمنية/ });
    fireEvent.click(finaleBtn);

    await waitFor(
      () => {
        expect(screen.getByText('كل عام وأنتِ بخير يا أمي')).toBeInTheDocument();
        expect(screen.getByText('كل عام وأنتِ أجمل أعوامي')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /عيشي اللحظة من جديد/ })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /احتفظي بالذكرى/ })).toBeInTheDocument();
      },
      { timeout: 3000 },
    );

    // Replay resets cleanly to Scene 01
    fireEvent.click(screen.getByRole('button', { name: /عيشي اللحظة من جديد/ }));
    await waitFor(
      () => {
        expect(screen.getByRole('button', { name: /ابدئي الرحلة يا أمي/ })).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });

  it('supports revealing garden phrases and toggling reduced motion', async () => {
    render(<App />);

    // Toggle reduced motion for instant accessible transitions
    const motionBtn = screen.getByRole('button', { name: /تقليل الحركة/ });
    fireEvent.click(motionBtn);
    expect(motionBtn).toHaveAttribute('aria-pressed', 'true');

    // Navigate directly to Garden scene via bottom scene dots
    const gardenNav = screen.getByRole('button', { name: 'الحديقة' });
    fireEvent.click(gardenNav);

    await waitFor(() => {
      expect(screen.getByText('حديقة الحب')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'أنتِ الأمان' }));
    await waitFor(() => {
      expect(screen.getByText('اكتشفتِ 1 من 8 ورود')).toBeInTheDocument();
    });
  });

  it('toggles cleanly between dark and light theme modes', () => {
    render(<App />);

    const toLightBtn = screen.getByRole('button', { name: 'الوضع الفاتح' });
    fireEvent.click(toLightBtn);
    expect(document.documentElement.dataset.theme).toBe('light');

    const toDarkBtn = screen.getByRole('button', { name: 'الوضع الداكن' });
    expect(toDarkBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(toDarkBtn);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
