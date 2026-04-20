/**
 * LexAI - Hukuki Bilgi Tabanı ve Yanıt Motoru
 * Türk Hukuku Mevzuatı Çerçevesinde Statik Analiz
 */

const legalKnowledge = [
  {
    category: 'İş Hukuku - Tazminat',
    keywords: ['kıdem', 'tazminat', 'kıdem tazminatı'],
    answer: `<strong>Kıdem Tazminatı Hakkında Bilgi</strong><br/><br/>
    Türk İş Hukuku'na göre kıdem tazminatı, en az <strong>1 yıl</strong> çalışan işçilere belirli koşullarda ödenen bir haktır.<br/><br/>
    <strong>Hesaplama Yöntemi:</strong><br/>
    • Her tam yıl için 30 günlük brüt ücret ödenir<br/>
    • Hesaplamada giydirilmiş brüt ücret esas alınır (yemek, yol, ikramiye vb. dahil)<br/><br/>
    <strong>Kıdem Tazminatına Hak Kazanılan Durumlar:</strong><br/>
    • İşverenin iş sözleşmesini haksız feshetmesi<br/>
    • İşçinin haklı nedenle istifa etmesi (4857 sk. m.24)<br/>
    • Askerlik veya emeklilik nedeniyle ayrılma<br/>
    • Kadın işçinin evlilikten itibaren 1 yıl içinde ayrılması<br/><br/>
    <em>Not: Kendi isteğinizle (haklı neden olmaksızın) istifa ederseniz kıdem tazminatı alamazsınız.</em>`
  },
  {
    category: 'İş Hukuku - Ücret',
    keywords: ['maaş', 'ücret', 'ödenmiyor', 'ödemiyor', 'maaşımı', 'ücretimi', 'bordro'],
    answer: `<strong>Maaş Ödenmemesi Durumunda Haklar</strong><br/><br/>
    İşverenin maaş ödememesi ciddi bir hak ihlalidir. İzlenebilecek yollar:<br/><br/>
    <strong>Yasal Haklarınız:</strong><br/>
    • 4857 sayılı İş Kanunu m.34 uyarınca, ücreti ödeme gününden itibaren 20 gün içinde mücbir bir neden dışında ödenmeyen işçi, iş görme borcunu yerine getirmekten kaçınabilir.<br/>
    • Bu nedenle işten ayrılmak "Haklı Nedenle Fesih" sayılır ve kıdem tazminatı hakkı doğurur.<br/><br/>
    <strong>Başvuru Yolları:</strong><br/>
    1. Çalışma ve İş Kurumu (İŞKUR) şikayeti.<br/>
    2. Arabuluculuk başvurusu (Dava şartıdır).<br/>
    3. İş Mahkemesi alacak davası.<br/><br/>
    <em>Zamanaşımı: Ücret alacaklarında süre 5 yıldır.</em>`
  },
  {
    category: 'Gayrimenkul Hukuku',
    keywords: ['kiracı', 'tahliye', 'ev sahibi', 'kira', 'kiracıyı', 'kontrat'],
    answer: `<strong>Kiracı Tahliyesi ve Kira Hukuku</strong><br/><br/>
    6098 sayılı Türk Borçlar Kanunu kapsamında tahliye nedenleri şunlardır:<br/><br/>
    • <strong>İhtiyaç Nedeniyle Tahliye:</strong> Kiraya verenin kendisi, eşi veya alt/üst soyu için konut ihtiyacı doğması.<br/>
    • <strong>İki Haklı İhtar:</strong> Bir kira yılı içinde kiranın ödenmemesi nedeniyle çekilen iki ihtar.<br/>
    • <strong>Tahliye Taahhütnamesi:</strong> Usulüne uygun düzenlenmiş yazılı beyan.<br/><br/>
    <strong>Önemli:</strong> Tahliye davaları <strong>Sulh Hukuk Mahkemesi</strong>'nde görülür. Yeni kira döneminden en az 3 ay önce ihtar çekilmesi gerekebilir.`
  },
  {
    category: 'Aile Hukuku',
    keywords: ['boşanma', 'boşan', 'evlilik', 'anlaşmalı', 'çekişmeli', 'nafaka', 'velayet'],
    answer: `<strong>Boşanma Süreci Hakkında Bilgi</strong><br/><br/>
    <strong>1. Anlaşmalı Boşanma:</strong><br/>
    • Evlilik en az 1 yıl sürmüş olmalı.<br/>
    • Taraflar tüm mali sonuçlarda ve çocukların durumunda uzlaşmış olmalı.<br/><br/>
    <strong>2. Çekişmeli Boşanma:</strong><br/>
    • Evlilik birliğinin temelinden sarsılması veya özel nedenler (zina, terk vb.).<br/><br/>
    <strong>Nafaka ve Velayet:</strong><br/>
    • Hakim, çocuğun üstün yararını gözeterek velayeti belirler. Gelir durumuna göre iştirak veya yoksulluk nafakasına hükmedilebilir.`
  },
  {
    category: 'Tüketici Hukuku',
    keywords: ['tüketici', 'ayıplı', 'ürün', 'garanti', 'iade', 'satıcı', 'defolu'],
    answer: `<strong>Tüketici Hakları ve İade Süreci</strong><br/><br/>
    6502 sayılı Kanun uyarınca ayıplı malda 4 seçimlik hakkınız vardır:<br/>
    1. Sözleşmeden dönme (İade).<br/>
    2. Satış bedelinden indirim.<br/>
    3. Ücretsiz onarım.<br/>
    4. Malın ayıpsız misli ile değiştirilmesi.<br/><br/>
    <strong>Başvuru:</strong> Değeri belirli limitlerin altında kalan uyuşmazlıklar için <strong>Tüketici Hakem Heyetleri</strong>'ne e-Devlet üzerinden ücretsiz başvurabilirsiniz.`
  }
  // İhtiyaca göre diğer kategoriler buraya eklenebilir...
];

const genericResponses = [
  `Sorunuzu analiz ettim. Bu durum Türk hukukunda detaylı inceleme gerektiren bir konu.<br/><br/>
  <strong>Size daha iyi yardımcı olabilmem için:</strong><br/>
  • Olay tam olarak ne zaman gerçekleşti?<br/>
  • Elinizde yazılı bir belge veya sözleşme var mı?<br/><br/>
  Bu detayları paylaşırsanız daha spesifik bilgi verebilirim.`,

  `Hukuki uyuşmazlığınız karmaşık bir yapıda olabilir. Genel olarak izlemeniz gereken ilk adım, tüm delilleri (yazışmalar, dekontlar, şahitler) koruma altına almaktır.<br/><br/>
  Kesin bir sonuç için bir avukat eşliğinde dosya incelemesi yapılması en sağlıklı yoldur.`,

  `Belirttiğiniz konuyla ilgili yasal süreleri (zamanaşımı ve hak düşürücü süreler) kaçırmamanız kritik önemdedir.<br/><br/>
  Durumunuzu biraz daha açabilirseniz, ilgili kanun maddeleri üzerinden rehberlik edebilirim.`
];

/**
 * Kullanıcı sorusuna en yakın yanıtı döner.
 * @param {string} question - Kullanıcının girdiği metin
 * @returns {string} - HTML formatında yanıt
 */
export function getLegalAnswer(question) {
  if (!question) return "Lütfen bir soru belirtin.";
  
  const normalizedQuestion = question.toLowerCase().trim();

  // Anahtar kelime eşleşmesi (Puanlama mantığı eklenebilir, şimdilik ilk eşleşen)
  const match = legalKnowledge.find(item => 
    item.keywords.some(keyword => normalizedQuestion.includes(keyword))
  );

  if (match) {
    return match.answer;
  }

  // Eşleşme yoksa rastgele genel bir cevap dön
  const randomIndex = Math.floor(Math.random() * genericResponses.length);
  return genericResponses[randomIndex];
}

/**
 * Yazıyor... animasyonu için gecikme süresi hesaplar.
 * @param {string} question 
 * @returns {number} - milisaniye cinsinden gecikme
 */
export function simulateThinkingDelay(question) {
  const baseDelay = 1000;
  const variableDelay = Math.min(question.length * 10, 1500);
  return baseDelay + variableDelay + (Math.random() * 500);
}
