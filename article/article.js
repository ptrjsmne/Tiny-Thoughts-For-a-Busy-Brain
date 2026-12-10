// ====== DATA ARTIKEL ======
const articles = {
  1: {
    title: "THE SILENCE OF <i>OVERTHINKING</i>",
    author: "@tinythoughts",
    date: "Oct 15, 2026",
    category: "THOUGHTS",
    image: "../images/me.jpg",
    leftText: `
      <p>In today's world, being surrounded by noise all the time is often seen as normal, while sitting in silence can feel strange or even terrifying. However, learning to quiet the mind is actually a valuable skill — some might even call it an art.</p>
      <p>Overthinking doesn't mean you are crazy. It is a painful cycle of isolation within your own head. When you let your thoughts spiral freely, you lose touch with reality. Many people say their worst fears come alive when they are alone with their thoughts, away from distractions.</p>
      <p>Spending time observing your thoughts also helps you get to know who you really are. When you're not influenced by the chaos of the world, you have the chance to listen to your own inner voice. This can lead to greater self-awareness and a clearer sense of what you truly want in life.</p>
    `,
    rightText: `
      <p>Of course, this doesn't mean you should suppress every thought completely. Human beings are complex creatures, and emotions are an important part of a healthy mind. The key is finding a balance between thinking and letting go.</p>
      <p>Learning to escape the silence of overthinking takes practice. You might start by doing simple things mindfully, like going for a walk, reading a book, or having a coffee in a café without checking your phone. Over time, you may discover that silence isn't something to fear — it's an opportunity for growth and peace of mind.</p>
      <p>In conclusion, the art of escaping overthinking is about learning to enjoy your own company. Once you master it, the silence can become not a punishment, but a gift.</p>
    `
  },
  2: {
    title: "BEHIND THE <i>FAKE SMILE</i>",
    author: "@tinythoughts",
    date: "Oct 12, 2026",
    category: "MINDFULNESS",
    image: "../images/fake.jpg",
    leftText: `
      <p>Not every smile tells the story of what someone truly feels. In a world that constantly demands us to be happy and positive, faking a smile often becomes a defense mechanism to hide the pain we carry inside.</p>
      <p>Hiding behind a fake smile doesn't mean you are weak; it simply means you are trying to survive. Sometimes, people wear masks to protect their loved ones from worrying. They feel a deep sense of isolation because nobody sees the real struggle beneath the surface.</p>
      <p>We must learn to look deeper. When you ask someone "how are you?", truly listen to their answer. A simple, honest conversation can be a lifeline for someone who feels trapped behind their own mask.</p>
    `,
    rightText: `
      <p>It is also crucial to be honest with yourself. If you are tired of pretending, allow yourself to be vulnerable, even if it's just for a moment. Acknowledge that it's okay not to be okay all the time.</p>
      <p>Learning to take off the mask takes immense courage. You might start by expressing small truths to a trusted friend. Over time, you may discover that authenticity is the first step toward true healing.</p>
      <p>In conclusion, shedding the fake smile is about embracing your true emotions. Once you master it, vulnerability can become not a weakness, but a beautiful human connection.</p>
    `
  },
  3: {
    title: "FIGHTING <i>INNER BATTLES</i>",
    author: "@tinythoughts",
    date: "Oct 10, 2026",
    category: "GUIDE",
    image: "../images/maybe.jpg",
    leftText: `
      <p>Some of the hardest struggles are the ones nobody else can see. We often look at others and assume they have it all figured out, completely unaware of the war raging inside their minds.</p>
      <p>Fighting an inner battle is exhausting. It drains your energy before the day even begins. It's the constant feeling of being at war with your own thoughts, where you are both the attacker and the victim, trying desperately to find a safe space in your own head.</p>
      <p>Acknowledging your inner battles is the first step to conquering them. When you stop fighting the feeling and start understanding it, you regain your power. It's okay to ask for help; you don't have to carry the weight alone.</p>
    `,
    rightText: `
      <p>Furthermore, remember to show yourself compassion. You are doing the best you can with the tools you currently have. Be gentle with your heart, just as you would be gentle with a friend in pain.</p>
      <p>Healing from inner battles is not a linear process. You will have days of victory and days of defeat. The key is to keep showing up for yourself, day after day. Over time, you may discover that your toughest battles gave you your greatest strength.</p>
      <p>In conclusion, facing your inner demons is a brave act. Once you master it, the battlefield of the mind can become a place of profound peace.</p>
    `
  },
  4: {
    title: "LOST IN <i>LONELINESS</i>",
    author: "@tinythoughts",
    date: "Oct 08, 2026",
    category: "LIFESTYLE",
    image: "../images/twin.jpg",
    leftText: `
      <p>Being surrounded by people doesn't always mean you feel less alone. It's a strange paradox: standing in a crowded room, laughing with friends, yet feeling a deep, hollow ache of isolation in your chest.</p>
      <p>Loneliness is not just about physical distance from others; it's about emotional connection. You can be in a relationship or have a family, and still feel unseen and misunderstood. This kind of loneliness hurts deeply because it feels invisible to those around you.</p>
      <p>Admitting that you feel lonely is not something to be ashamed of. It is a universal human experience. By opening up about it, you allow others to see you and connect with you on a much deeper level.</p>
    `,
    rightText: `
      <p>To combat loneliness, we must first learn to build a healthy relationship with ourselves. We often try to fill the void with distractions, but true peace comes from within. Get to know your own company and learn to enjoy it.</p>
      <p>Reaching out to others is also vital. Sometimes, a simple text to an old friend or joining a community group can make a world of difference. Over time, you may discover that everyone is fighting their own version of loneliness.</p>
      <p>In conclusion, being lost in loneliness is a temporary state. Once you master it, solitude can become not a curse, but an invitation to find your true tribe.</p>
    `
  },
  5: {
    title: "A HEART FULL OF <i>EMPTINESS</i>",
    author: "@tinythoughts",
    date: "Oct 05, 2026",
    category: "BOOKS",
    image: "../images/both.jpg",
    leftText: `
      <p>Sometimes, you feel empty even when everything seems fine. On the outside, you have the perfect life, the right job, and a supportive circle. But inside, there's a persistent, numbing void that nothing seems to fill.</p>
      <p>This emptiness often stems from losing touch with your purpose or what truly brings you joy. We spend so much time chasing societal expectations that we forget to check in with our own hearts. It's a painful realization that you have been living a life that isn't really yours.</p>
      <p>Recognizing the emptiness is a painful but necessary step. It forces you to stop and ask difficult questions about what you truly value. It is a signal that something needs to change.</p>
    `,
    rightText: `
      <p>Filling the void starts with small, intentional actions. Reconnect with old hobbies, spend time in nature, or explore new passions. Don't be afraid to seek professional help if the emptiness feels too heavy to bear alone.</p>
      <p>Remember that healing is not about instant gratification. It's about planting seeds of joy and watching them grow slowly. Over time, you may discover that the emptiness was just a space waiting to be filled with meaning.</p>
      <p>In conclusion, acknowledging a heart full of emptiness is a journey of self-discovery. Once you master it, the void can become not a black hole, but a blank canvas for a new beginning.</p>
    `
  },
  6: {
    title: "THE WEIGHT OF <i>SADNESS</i>",
    author: "@tinythoughts",
    date: "Oct 01, 2026",
    category: "TRAVEL",
    image: "../images/you.jpg",
    leftText: `
      <p>Sometimes, sadness is a feeling that words cannot explain. It settles over you like a heavy fog, making it hard to breathe or see clearly. It's not always triggered by a specific event; sometimes, it just is.</p>
      <p>Carrying this weight can be incredibly exhausting. You try to push through your daily routine, but every step feels like walking through mud. People might tell you to "cheer up," not understanding that sadness isn't a switch you can simply turn off.</p>
      <p>It is vital to give yourself permission to feel sad. You don't have to rush the healing process. Allow yourself to sit with the emotion, to cry if you need to, and to be gentle with your own heart.</p>
    `,
    rightText: `
      <p>Finding healthy ways to release the weight is crucial. Journaling, creating art, or simply talking to a therapist can help lighten the burden. Sometimes, a long walk or listening to a sad song is enough to let the tears flow and lighten the soul.</p>
      <p>Remember that sadness is not a permanent state. It is a wave that comes and goes, like the tide. Over time, you may discover that the weight you carried made you more empathetic and deeply connected to others.</p>
      <p>In conclusion, the weight of sadness is a testament to your depth. Once you learn to carry it, the heaviness can become not a burden, but a source of profound strength.</p>
    `
  }
};

// ====== RENDER HALAMAN DETAIL ARTIKEL ======
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const articleTitleEl = document.getElementById("article-title");

if (articleTitleEl) {
  const data = articles[id];

  if (!data) {
    document.querySelector(".article-detail").innerHTML = `
      <a href="../articles/articles.html" class="back-link">← Kembali ke Articles</a>
      <h1 class="article-title">Artikel tidak ditemukan.</h1>
      <p class="article-excerpt">Sepertinya link yang kamu buka tidak valid.</p>
    `;
  } else {
    document.title = data.title.replace(/<[^>]*>?/gm, '') + " - Tiny Thoughts"; // Hapus tag HTML di judul tab
    
    // Isi Data Utama
    document.getElementById("article-image").src = data.image;
    document.getElementById("article-image").alt = data.title;
    document.getElementById("article-title").innerHTML = data.title; // Pake innerHTML karena ada tag <i>
    document.getElementById("article-author").textContent = data.author;
    document.getElementById("article-category").textContent = data.category;
    document.getElementById("article-date").textContent = data.date;
    
    // Isi Teks Kiri
    document.getElementById("article-body-left").innerHTML = data.leftText;
    
    // Isi Teks Kanan (dan Gambar Kedua)
    const rightCol = document.getElementById("article-body-right");
    rightCol.innerHTML = data.rightText;
    
    // Tambahkan gambar kedua di bawah teks kolom kanan (jika ada)
    if (data.image2) {
        const img2 = document.createElement("div");
        img2.className = "second-image-wrapper";
        img2.innerHTML = `<img src="${data.image2}" alt="Second Image">`;
        rightCol.appendChild(img2);
    }
  }
}