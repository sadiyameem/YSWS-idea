let btn = document.getElementById('btn');
let output = document.getElementById('output');
let quote = [
    "More than 85% of plant life is found in the ocean.",
    "Banana is actually an Arabic word for fingers.",
    "Cabbage has 91% water content.",
    "Oak trees do not produce acorns until they become 50 years old.",
    "Lightning is known to strike oak trees more than any other tree.",
    "Some plants can “walk.”: The creeping vine called the “walking palm” (Socratea exorrhiza) in Central and South America appears to move slowly by growing new roots in the direction of sunlight.",
    "Bamboo is the fastest-growing plant.: Certain bamboo species can grow up to 91 centimeters (about 35 inches) in a single day.",
    "Some plants “sleep” at night.: Many plants, like prayer plants (Maranta), fold their leaves upward at night, almost like they’re praying or sleeping.",
    "They use sweet nectar as bait.: Venus flytraps lure insects with sweet-smelling nectar secreted on their leaves, attracting ants, beetles, and spiders.",
    " Some trees can “talk” to each other.: Trees like those in forests can send chemical signals through the air or underground networks to warn each other about pests.",
];


btn.addEventListener('click', function() {
    var randomQuote = quote[Math.floor(Math.random() * quote.length)]
    output.innerHTML = randomQuote;
});