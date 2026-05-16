const passages = {
  easy: [
    "The quick brown fox jumps over the lazy dog near the old stone bridge.",
    "She sells seashells by the seashore on warm and sunny summer mornings.",
    "A good book can take you on an adventure without leaving your chair.",
    "The cat sat quietly on the warm mat by the glowing fireplace.",
    "Learning to type faster will help you get more things done each day.",
    "Every morning brings a fresh start and a new chance to do better.",
    "The bright stars filled the dark sky on that cold winter night.",
    "Practice makes perfect when it comes to mastering any new skill in life.",
  ],
  medium: [
    "The development of modern technology has transformed how people communicate, work, and experience the world around them in many profound ways.",
    "Scientists believe that consistent exercise not only strengthens the body but also significantly improves mental clarity and emotional well-being over time.",
    "The ancient city of Rome was built over many centuries and served as the powerful center of one of history's greatest empires.",
    "Renewable energy technologies like solar panels and wind turbines are essential tools in the global effort to reduce harmful carbon emissions.",
    "The invention of the printing press in the fifteenth century revolutionized the spread of knowledge and ideas across Europe and the wider world.",
    "Reading widely and thinking critically are among the most valuable intellectual habits a person can develop and maintain throughout their lifetime.",
    "The complexity of the human brain continues to amaze researchers who study its billions of interconnected neurons and countless dynamic neural pathways.",
  ],
  hard: [
    "The epistemological implications of quantum mechanics fundamentally challenge classical determinism, suggesting that uncertainty is not merely a limitation of measurement but an intrinsic property of physical reality itself.",
    "Contemporary discourse surrounding algorithmic governance necessitates rigorous interdisciplinary examination of how computational systems perpetuate or exacerbate existing socioeconomic inequalities within ostensibly neutral democratic institutions.",
    "The neurobiological mechanisms underlying synaptic plasticity—specifically long-term potentiation and depression—provide the molecular substrate for learning and memory consolidation in the mammalian hippocampus and prefrontal cortex.",
    "Byzantine iconoclasm represented not merely a theological dispute over sacred images but a profound political struggle over imperial authority, ecclesiastical power, and the very nature of religious representation in public life.",
    "Stochastic gradient descent and its adaptive variants remain foundational optimization algorithms in deep learning, balancing computational efficiency with convergence guarantees across high-dimensional, non-convex loss landscapes.",
    "The phenomenological tradition inaugurated by Husserl and extended by Heidegger and Merleau-Ponty radically reoriented philosophical inquiry toward the structure of lived experience, embodiment, and the nature of intentionality.",
  ],
};

export const getRandomPassage = (difficulty) => {
  const list = passages[difficulty] || passages.medium;
  return list[Math.floor(Math.random() * list.length)];
};

export default passages;