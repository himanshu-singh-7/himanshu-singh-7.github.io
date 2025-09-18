// Game Data and Word Collections
class GameData {
    constructor() {
        this.wordCategories = {
            common: {
                name: "Common Words",
                words: [
                    "the", "be", "to", "of", "and", "a", "in", "that", "have", "I", "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
                    "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my", "one", "all", "would", "there", "their",
                    "what", "so", "up", "out", "if", "about", "who", "get", "which", "go", "me", "when", "make", "can", "like", "time", "no", "just", "him",
                    "know", "take", "people", "into", "year", "your", "good", "some", "could", "them", "see", "other", "than", "then", "now", "look", "only",
                    "come", "its", "over", "think", "also", "back", "after", "use", "two", "how", "our", "work", "first", "well", "way", "even", "new", "want",
                    "because", "any", "these", "give", "day", "most", "us", "is", "water", "long", "find", "here", "thing", "every", "great", "where", "much",
                    "before", "move", "right", "boy", "old", "too", "same", "tell", "does", "set", "three", "must", "air", "well", "large", "big", "even",
                    "such", "follow", "act", "why", "ask", "men", "change", "went", "light", "kind", "off", "need", "house", "picture", "try", "again", "animal",
                    "point", "mother", "world", "near", "build", "self", "earth", "father", "head", "stand", "own", "page", "should", "country", "found",
                    "answer", "school", "grow", "study", "still", "learn", "plant", "cover", "food", "sun", "four", "between", "state", "keep", "eye", "never",
                    "last", "let", "thought", "city", "tree", "cross", "farm", "hard", "start", "might", "story", "saw", "far", "sea", "draw", "left", "late",
                    "run", "while", "press", "close", "night", "real", "life", "few", "north", "open", "seem", "together", "next", "white", "children", "begin",
                    "got", "walk", "example", "ease", "paper", "group", "always", "music", "those", "both", "mark", "often", "letter", "until", "mile", "river",
                    "car", "feet", "care", "second", "book", "carry", "took", "science", "eat", "room", "friend", "began", "idea", "fish", "mountain", "stop",
                    "once", "base", "hear", "horse", "cut", "sure", "watch", "color", "face", "wood", "main", "enough", "plain", "girl", "usual", "young", "ready",
                    "above", "ever", "red", "list", "though", "feel", "talk", "bird", "soon", "body", "dog", "family", "direct", "leave", "song", "measure", "door"
                ]
            },
            programming: {
                name: "Programming Terms",
                words: [
                    "function", "variable", "array", "object", "string", "number", "boolean", "null", "undefined", "class", "method", "property", "parameter",
                    "return", "if", "else", "for", "while", "switch", "case", "break", "continue", "try", "catch", "throw", "async", "await", "promise",
                    "callback", "event", "listener", "handler", "element", "document", "window", "console", "log", "error", "debug", "test", "code",
                    "algorithm", "data", "structure", "stack", "queue", "tree", "graph", "node", "edge", "vertex", "hash", "map", "set", "list", "tuple",
                    "dictionary", "key", "value", "index", "length", "size", "count", "push", "pop", "shift", "unshift", "slice", "splice", "join", "split",
                    "filter", "reduce", "forEach", "find", "indexOf", "includes", "some", "every", "sort", "reverse", "concat", "substring", "charAt",
                    "toLowerCase", "toUpperCase", "trim", "replace", "match", "search", "parseInt", "parseFloat", "isNaN", "typeof", "instanceof", "new",
                    "delete", "this", "super", "static", "public", "private", "protected", "abstract", "interface", "implements", "extends", "import", "export",
                    "module", "require", "package", "library", "framework", "api", "rest", "json", "xml", "html", "css", "javascript", "typescript", "python",
                    "java", "cpp", "csharp", "php", "ruby", "go", "rust", "swift", "kotlin", "scala", "haskell", "sql", "database", "table", "query", "select",
                    "insert", "update", "create", "alter", "drop", "index", "primary", "foreign", "constraint", "transaction", "commit", "rollback",
                    "server", "client", "request", "response", "get", "post", "put", "patch", "header", "body", "status", "url", "uri", "endpoint"
                ]
            },
            quotes: {
                name: "Famous Quotes",
                quotes: [
                    "The only way to do great work is to love what you do.",
                    "Life is what happens to you while you're busy making other plans.",
                    "The future belongs to those who believe in the beauty of their dreams.",
                    "It is during our darkest moments that we must focus to see the light.",
                    "The way to get started is to quit talking and begin doing.",
                    "Your time is limited, so don't waste it living someone else's life.",
                    "If life were predictable it would cease to be life, and be without flavor.",
                    "If you look at what you have in life, you'll always have more.",
                    "Life is a succession of lessons which must be lived to be understood.",
                    "The only impossible journey is the one you never begin.",
                    "Never let the fear of striking out keep you from playing the game.",
                    "Life is either a daring adventure or nothing at all.",
                    "Believe you can and you're halfway there.",
                    "The only person you are destined to become is the person you decide to be.",
                    "Go confidently in the direction of your dreams.",
                    "Success is not final, failure is not fatal, it is the courage to continue that counts.",
                    "The best time to plant a tree was twenty years ago. The second best time is now.",
                    "Whether you think you can or you think you can't, you're right.",
                    "Innovation distinguishes between a leader and a follower.",
                    "Stay hungry, stay foolish."
                ]
            },
            sentences: {
                name: "Sentences",
                sentences: [
                    "The quick brown fox jumps over the lazy dog.",
                    "A journey of a thousand miles begins with a single step.",
                    "Practice makes perfect when you want to improve your typing speed.",
                    "Technology has revolutionized the way we communicate and work.",
                    "Learning to type efficiently is an essential skill in today's digital world.",
                    "The internet has connected people from all corners of the globe.",
                    "Programming languages help us create amazing software applications.",
                    "Artificial intelligence is transforming industries across the world.",
                    "Climate change requires immediate action from governments and individuals.",
                    "Education is the most powerful weapon which you can use to change the world.",
                    "Music has the power to heal the soul and bring people together.",
                    "Space exploration continues to push the boundaries of human knowledge.",
                    "The human brain is capable of incredible feats of memory and creativity.",
                    "Renewable energy sources are becoming increasingly important for our future.",
                    "Social media has changed how we share information and connect with others."
                ]
            },
            numbers: {
                name: "Numbers & Symbols",
                content: [
                    "1234567890", "!@#$%^&*()", "[]{}()<>", "+=_-|\\", "~`\"':;,.", "/?",
                    "123 Main Street", "phone: (555) 123-4567", "email@example.com",
                    "price: $29.99", "discount: 15% off", "coordinates: 40.7128°N, 74.0060°W",
                    "password: myP@ssw0rd!", "version 2.1.3", "ratio 3:4:5",
                    "temperature: -5°C to 25°C", "time: 9:30 AM - 5:45 PM",
                    "binary: 1010110011", "hex: #FF5733", "percentage: 87.5%"
                ]
            }
        };

        this.difficultySettings = {
            1: { name: "Beginner", wpm: 15, errorThreshold: 10, wordLength: [3, 5] },
            2: { name: "Easy", wpm: 25, errorThreshold: 8, wordLength: [4, 6] },
            3: { name: "Medium", wpm: 40, errorThreshold: 5, wordLength: [4, 8] },
            4: { name: "Hard", wpm: 60, errorThreshold: 3, wordLength: [5, 10] },
            5: { name: "Expert", wpm: 80, errorThreshold: 2, wordLength: [6, 12] }
        };

        this.gameModes = {
            timeAttack: {
                name: "Time Attack",
                description: "Type as much as you can in limited time",
                durations: [60, 120, 180, 300] // 1, 2, 3, 5 minutes
            },
            endless: {
                name: "Endless Mode",
                description: "Keep typing until you make too many mistakes",
                maxErrors: 5
            },
            accuracy: {
                name: "Accuracy Challenge",
                description: "Focus on precision over speed",
                targetAccuracy: 98,
                minWords: 50
            },
            speedBurst: {
                name: "Speed Burst",
                description: "Quick 30-second speed challenges",
                duration: 30,
                rounds: 3
            }
        };
    }

    generateText(category, difficulty, length = 50) {
        const diff = this.difficultySettings[difficulty];
        let words = [];

        switch (category) {
            case 'common':
                words = this.filterWordsByLength(this.wordCategories.common.words, diff.wordLength);
                break;
            case 'programming':
                words = this.filterWordsByLength(this.wordCategories.programming.words, diff.wordLength);
                break;
            case 'quotes':
                return this.generateQuoteText(length);
            case 'sentences':
                return this.generateSentenceText(length);
            case 'numbers':
                return this.generateNumberText(length);
        }

        return this.shuffleArray(words).slice(0, length).join(' ');
    }

    filterWordsByLength(words, lengthRange) {
        return words.filter(word => 
            word.length >= lengthRange[0] && word.length <= lengthRange[1]
        );
    }

    generateQuoteText(targetLength) {
        const quotes = this.wordCategories.quotes.quotes;
        let text = '';
        let wordCount = 0;

        while (wordCount < targetLength) {
            const quote = quotes[Math.floor(Math.random() * quotes.length)];
            const words = quote.split(' ');
            
            if (wordCount + words.length <= targetLength) {
                text += (text ? ' ' : '') + quote;
                wordCount += words.length;
            } else {
                const remainingWords = targetLength - wordCount;
                text += (text ? ' ' : '') + words.slice(0, remainingWords).join(' ');
                break;
            }
        }

        return text;
    }

    generateSentenceText(targetLength) {
        const sentences = this.wordCategories.sentences.sentences;
        let text = '';
        let wordCount = 0;

        while (wordCount < targetLength) {
            const sentence = sentences[Math.floor(Math.random() * sentences.length)];
            const words = sentence.split(' ');
            
            if (wordCount + words.length <= targetLength) {
                text += (text ? ' ' : '') + sentence;
                wordCount += words.length;
            } else {
                const remainingWords = targetLength - wordCount;
                text += (text ? ' ' : '') + words.slice(0, remainingWords).join(' ');
                break;
            }
        }

        return text;
    }

    generateNumberText(targetLength) {
        const content = this.wordCategories.numbers.content;
        let text = '';
        let wordCount = 0;

        while (wordCount < targetLength) {
            const item = content[Math.floor(Math.random() * content.length)];
            const words = item.split(' ');
            
            if (wordCount + words.length <= targetLength) {
                text += (text ? ' ' : '') + item;
                wordCount += words.length;
            } else {
                break;
            }
        }

        return text;
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    calculateScore(wpm, accuracy, mode, difficulty) {
        const baseScore = wpm * accuracy / 100;
        const difficultyMultiplier = difficulty * 0.2 + 0.8;
        const modeMultiplier = this.getModeMultiplier(mode);
        
        return Math.round(baseScore * difficultyMultiplier * modeMultiplier);
    }

    getModeMultiplier(mode) {
        const multipliers = {
            timeAttack: 1.0,
            endless: 1.2,
            accuracy: 1.5,
            speedBurst: 0.8
        };
        return multipliers[mode] || 1.0;
    }
}

// Export for use in other files
window.GameData = GameData;