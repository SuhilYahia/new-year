import { describe, expect, it } from 'vitest';
import { GIFT_CONTENT } from '../content/giftContent';

describe('Personalized gift content integrity', () => {
  it('preserves exact recipient, sender, and year', () => {
    expect(GIFT_CONTENT.recipientName).toBe('سعاد محمد حسن');
    expect(GIFT_CONTENT.senderSignature).toBe('ابنكِ سهيل ❤️');
    expect(GIFT_CONTENT.year).toBe('2027');
  });

  it('contains all seven interconnected scenes', () => {
    expect(GIFT_CONTENT.scenesMeta).toHaveLength(7);
    expect(GIFT_CONTENT.scenesMeta.map((s) => s.id)).toEqual([
      'awakening',
      'name-reveal',
      'rose-garden',
      'bouquet',
      'envelope',
      'personal-letter',
      'finale',
    ]);
  });

  it('contains all eight garden rose phrases verbatim', () => {
    expect(GIFT_CONTENT.roseGarden.phrases).toEqual([
      'أنتِ الأمان',
      'أنتِ البركة',
      'أنتِ الحب الذي لا ينتهي',
      'أنتِ أجمل هدايا العمر',
      'أنتِ نور حياتي',
      'أنتِ دعائي وأمنيتي',
      'أنتِ تاج رأسي',
      'أحبكِ يا أمي',
    ]);
  });

  it('preserves the exact verbatim personal letter paragraph-for-paragraph', () => {
    const texts = GIFT_CONTENT.personalLetter.paragraphs.map((p) => p.text);
    expect(texts).toEqual([
      'إلى أمي الغالية، سعاد محمد حسن',
      'يا أمي، مع بداية عامٍ جديد، وبينما يتمنى الناس أمنياتٍ كثيرة، تختصر أمنياتي كلها في أمنية واحدة: أن تبقي لي بخير.',
      'أنتِ أول وطنٍ عرفته، وأصدق حبٍ عشته، وأحنّ قلبٍ احتواني. ومهما بلغت من العمر، سأظل ذلك الطفل الذي يجد الأمان في قربكِ، والطمأنينة في صوتكِ، والبركة في دعائكِ.',
      'يا أمي، إن كان في حياتي خير، فبفضل الله ثم دعائكِ، وإن كان في طريقي نور، فمن أثر رضاكِ.',
      'ولو جمعت لكِ كل ورود الأرض، لما أوفيتكِ شيئًا من جميلكِ، ولو أهديتكِ أجمل الكلمات، لما استطعت أن أصف مكانتكِ في قلبي.',
      'ومع بداية عام 2027، أسأل الله أن يحفظكِ بعينه التي لا تنام، وأن يلبسكِ ثوب الصحة والعافية، ويملأ قلبكِ سعادةً وطمأنينة، ويجعل كل أيامكِ خيرًا وبركة، ويرزقني برّكِ ورضاكِ ما حييت.',
      'كل عام وأنتِ نبض قلبي، وبركة عمري، وأجمل نعم الله في حياتي.',
      'كل عام وأنا أحمد الله على وجودكِ، وأدعو أن تبقي تاجًا فوق رأسي.',
      'أحبكِ حبًا لا تختصره الكلمات، ولا تحدّه السنين، ولا توفيه ورود العالم.',
      'إليكِ كل الورد، وكل الحب، وكل الدعاء.',
      'ابنكِ سهيل ❤️',
      '2027',
    ]);
  });

  it('preserves the final prayer and finale actions', () => {
    expect(GIFT_CONTENT.finale.prayer).toBe(
      'اللهم احفظ أمي، وأطل عمرها في طاعتك، وارزقها الصحة والعافية والسعادة، واجعل أيامها مليئة بالخير والبركة.',
    );
    expect(GIFT_CONTENT.finale.replayCta).toBe('عيشي اللحظة من جديد');
    expect(GIFT_CONTENT.finale.saveCta).toBe('احتفظي بالذكرى');
  });
});
