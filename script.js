// Expanded Educational Dataset: 8 Services & their real-world analogies
const cardsData = [
    // Foundational Services
    { id: 'ec2', type: 'service', text: '💻 Amazon EC2\n(Compute)', audioExplanation: 'Correct! Amazon E C 2 is a rented virtual computer running in a remote data center.' },
    { id: 'ec2', type: 'analogy', text: 'A rented virtual computer running in a remote data center.', audioExplanation: 'Correct! Amazon E C 2 is a rented virtual computer running in a remote data center.' },
    
    { id: 's3', type: 'service', text: '🪣 Amazon S3\n(Storage)', audioExplanation: 'Awesome match! Amazon S 3 is an infinite digital file cabinet to drop photos, videos, and static files.' },
    { id: 's3', type: 'analogy', text: 'An infinite digital file cabinet to drop photos, videos, and static files.', audioExplanation: 'Awesome match! Amazon S 3 is an infinite digital file cabinet to drop photos, videos, and static files.' },
    
    { id: 'rds', type: 'service', text: '🗄️ Amazon RDS\n(Database)', audioExplanation: 'Nice job! Amazon R D S is an Excel spreadsheet on steroids that organizes system data perfectly.' },
    { id: 'rds', type: 'analogy', text: 'An Excel spreadsheet on steroids that organizes system data perfectly.', audioExplanation: 'Nice job! Amazon R D S is an Excel spreadsheet on steroids that organizes system data perfectly.' },
    
    { id: 'iam', type: 'service', text: '🔑 AWS IAM\n(Security)', audioExplanation: 'Spot on! A W S I Am is like a security bouncer determining who has access to which room.' },
    { id: 'iam', type: 'analogy', text: 'The security bouncer determining who has access to which room.', audioExplanation: 'Spot on! A W S I Am is like a security bouncer determining who has access to which room.' },

    // NEW: Advanced Architecture Services
    { id: 'lambda', type: 'service', text: '⚡ AWS Lambda\n(Serverless Compute)', audioExplanation: 'Great match! AWS Lambda is like a taxi driver: it only turns on and charges you when you need to go somewhere.' },
    { id: 'lambda', type: 'analogy', text: 'A taxi driver that only wakes up and charges you when a passenger requests a ride.', audioExplanation: 'Great match! AWS Lambda is like a taxi driver: it only turns on and charges you when you need to go somewhere.' },

    { id: 'cloudfront', type: 'service', text: '🌐 Amazon CloudFront\n(CDN)', audioExplanation: 'Correct! CloudFront is like a local grocery store chain that keeps products close to your house so you do not have to travel to the central factory.' },
    { id: 'cloudfront', type: 'analogy', text: 'Local convenience stores that keep popular items closer to customers for faster delivery.', audioExplanation: 'Correct! CloudFront is like a local grocery store chain that keeps products close to your house so you do not have to travel to the central factory.' },

    { id: 'vpc', type: 'service', text: '🧱 Amazon VPC\n(Networking)', audioExplanation: 'Nice! A VPC is like a gated community inside the public cloud with its own private fences and security gates.' },
    { id: 'vpc', type: 'analogy', text: 'A secure, gated private neighborhood built inside a massive public city.', audioExplanation: 'Nice! A VPC is like a gated community inside the public cloud with its own private fences and security gates.' },

    { id: 'autoscaling', type: 'service', text: '📈 AWS Auto Scaling\n(Scalability)', audioExplanation: 'Awesome! Auto Scaling is like a bouncer adding more entry lines when a nightclub gets busy, then closing them when people leave.' },
    { id: 'autoscaling', type: 'analogy', text: 'An elastic rubber band that stretches automatically when pulled, and shrinks when released.', audioExplanation: 'Awesome! Auto Scaling is like a bouncer adding more entry lines when a nightclub gets busy, then closing them when people leave.' }
];

let selectedCards = [];
let matchedCount = 0;

const grid = document.getElementById('game-grid');
const scoreEl = document.getElementById('score');
const winMsg = document.getElementById('win-message');
const resetBtn = document.getElementById('reset-btn');

// True Randomizing Function (Fisher-Yates Shuffle Algorithm)
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// AI Audio Capability: Make the browser speak
function speakExplanation(textToSpeak) {
    // Check if browser supports Web Speech API
    if ('speechSynthesis' in window) {
        // Stop any currently speaking audio first so sounds don't overlap
        window.speechSynthesis.cancel(); 
        
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = 1.0; // Normal speech speed
        utterance.pitch = 1.0; // Normal pitch voice
        window.speechSynthesis.speak(utterance);
    }
}

function initializeGame() {
    grid.innerHTML = '';
    winMsg.classList.add('hidden');
    selectedCards = [];
    matchedCount = 0;
    scoreEl.textContent = matchedCount;

    // Create a shallow copy and shuffle them dynamically
    const randomCards = shuffle([...cardsData]);

    randomCards.forEach(cardInfo => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.innerText = cardInfo.text;
        
        cardElement.dataset.id = cardInfo.id;
        cardElement.dataset.type = cardInfo.type;
        cardElement.dataset.audio = cardInfo.audioExplanation;

        cardElement.addEventListener('click', handleCardClick);
        grid.appendChild(cardElement);
    });
}

function handleCardClick(e) {
    const clickedCard = e.currentTarget;

    if (clickedCard.classList.contains('matched') || selectedCards.includes(clickedCard)) return;

    clickedCard.classList.add('selected');
    selectedCards.push(clickedCard);

    if (selectedCards.length === 2) {
        const [card1, card2] = selectedCards;

        if (card1.dataset.id === card2.dataset.id && card1.dataset.type !== card2.dataset.type) {
            card1.classList.remove('selected');
            card2.classList.remove('selected');
            card1.classList.add('matched');
            card2.classList.add('matched');
            
            matchedCount++;
            scoreEl.textContent = matchedCount;
            selectedCards = [];

            // AI TALKING CAPABILITY TRIGGERED HERE
            speakExplanation(card1.dataset.audio);

            if (matchedCount === cardsData.length / 2) {
                setTimeout(() => {
                    winMsg.classList.remove('hidden');
                    speakExplanation("Congratulations! You successfully matched all the foundational AWS services. You are a Cloud Certified Genius!");
                }, 1000);
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('selected');
                card2.classList.remove('selected');
                selectedCards = [];
            }, 600);
        }
    }
}

resetBtn.addEventListener('click', initializeGame);
initializeGame();