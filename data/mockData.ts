
import { Lesson, LeaderboardEntry, VocabItem, Question } from "../types";

// --- 1. VOCABULARY DATABASE (Expanded for 10 Lessons A1-B2) ---
export const VOCABULARY_DATABASE: VocabItem[] = [
    // === LEVEL A1 (Beginner) ===
    // Topic: Greetings & Basics
    { id: 'a1_1', word: 'Hello', meaning: 'Xin chào', level: 'A1', topic: 'Greetings', exampleSentence: 'Hello, nice to meet you.', exampleTranslation: 'Xin chào, rất vui được gặp bạn.' },
    { id: 'a1_2', word: 'Goodbye', meaning: 'Tạm biệt', level: 'A1', topic: 'Greetings', exampleSentence: 'Goodbye, see you tomorrow.', exampleTranslation: 'Tạm biệt, hẹn gặp lại ngày mai.' },
    { id: 'a1_3', word: 'Thank you', meaning: 'Cảm ơn', level: 'A1', topic: 'Greetings', exampleSentence: 'Thank you for the gift.', exampleTranslation: 'Cảm ơn vì món quà.' },
    { id: 'a1_4', word: 'Sorry', meaning: 'Xin lỗi', level: 'A1', topic: 'Greetings', exampleSentence: 'I am sorry for being late.', exampleTranslation: 'Tôi xin lỗi vì đến trễ.' },
    { id: 'a1_5', word: 'Please', meaning: 'Làm ơn', level: 'A1', topic: 'Greetings', exampleSentence: 'Please help me.', exampleTranslation: 'Làm ơn giúp tôi với.' },
    
    // Topic: Food & Drink
    { id: 'a1_6', word: 'Water', meaning: 'Nước', level: 'A1', topic: 'Food', exampleSentence: 'I drink water every day.', exampleTranslation: 'Tôi uống nước mỗi ngày.' },
    { id: 'a1_7', word: 'Bread', meaning: 'Bánh mì', level: 'A1', topic: 'Food', exampleSentence: 'I eat bread for breakfast.', exampleTranslation: 'Tôi ăn bánh mì cho bữa sáng.' },
    { id: 'a1_8', word: 'Apple', meaning: 'Quả táo', level: 'A1', topic: 'Food', exampleSentence: 'This apple is red.', exampleTranslation: 'Quả táo này màu đỏ.' },
    { id: 'a1_9', word: 'Milk', meaning: 'Sữa', level: 'A1', topic: 'Food', exampleSentence: 'Cats like milk.', exampleTranslation: 'Mèo thích sữa.' },
    { id: 'a1_10', word: 'Rice', meaning: 'Cơm', level: 'A1', topic: 'Food', exampleSentence: 'We eat rice for dinner.', exampleTranslation: 'Chúng tôi ăn cơm vào bữa tối.' },

    // Topic: Family
    { id: 'a1_11', word: 'Mother', meaning: 'Mẹ', level: 'A1', topic: 'Family', exampleSentence: 'My mother is kind.', exampleTranslation: 'Mẹ tôi rất tốt bụng.' },
    { id: 'a1_12', word: 'Father', meaning: 'Bố', level: 'A1', topic: 'Family', exampleSentence: 'My father works hard.', exampleTranslation: 'Bố tôi làm việc chăm chỉ.' },
    { id: 'a1_13', word: 'Brother', meaning: 'Anh/Em trai', level: 'A1', topic: 'Family', exampleSentence: 'I have one brother.', exampleTranslation: 'Tôi có một người anh trai.' },
    { id: 'a1_14', word: 'Sister', meaning: 'Chị/Em gái', level: 'A1', topic: 'Family', exampleSentence: 'My sister is a student.', exampleTranslation: 'Em gái tôi là học sinh.' },
    { id: 'a1_15', word: 'House', meaning: 'Ngôi nhà', level: 'A1', topic: 'Family', exampleSentence: 'Our house is small but cozy.', exampleTranslation: 'Nhà của chúng tôi nhỏ nhưng ấm cúng.' },

    // === LEVEL A2 (Elementary) ===
    // Topic: Travel
    { id: 'a2_1', word: 'Airport', meaning: 'Sân bay', level: 'A2', topic: 'Travel', exampleSentence: 'We arrived at the airport early.', exampleTranslation: 'Chúng tôi đến sân bay sớm.' },
    { id: 'a2_2', word: 'Ticket', meaning: 'Vé', level: 'A2', topic: 'Travel', exampleSentence: 'I lost my train ticket.', exampleTranslation: 'Tôi làm mất vé tàu.' },
    { id: 'a2_3', word: 'Passport', meaning: 'Hộ chiếu', level: 'A2', topic: 'Travel', exampleSentence: 'Do not forget your passport.', exampleTranslation: 'Đừng quên hộ chiếu của bạn.' },
    { id: 'a2_4', word: 'Hotel', meaning: 'Khách sạn', level: 'A2', topic: 'Travel', exampleSentence: 'The hotel has a pool.', exampleTranslation: 'Khách sạn có hồ bơi.' },
    { id: 'a2_5', word: 'Map', meaning: 'Bản đồ', level: 'A2', topic: 'Travel', exampleSentence: 'We used a map to find the museum.', exampleTranslation: 'Chúng tôi dùng bản đồ để tìm bảo tàng.' },

    // Topic: Daily Routine
    { id: 'a2_6', word: 'Wake up', meaning: 'Thức dậy', level: 'A2', topic: 'Routine', exampleSentence: 'I wake up at 6 AM.', exampleTranslation: 'Tôi thức dậy lúc 6 giờ sáng.' },
    { id: 'a2_7', word: 'Shower', meaning: 'Tắm', level: 'A2', topic: 'Routine', exampleSentence: 'I take a shower every morning.', exampleTranslation: 'Tôi tắm vào mỗi buổi sáng.' },
    { id: 'a2_8', word: 'Work', meaning: 'Làm việc', level: 'A2', topic: 'Routine', exampleSentence: 'She goes to work by bus.', exampleTranslation: 'Cô ấy đi làm bằng xe buýt.' },
    { id: 'a2_9', word: 'Study', meaning: 'Học', level: 'A2', topic: 'Routine', exampleSentence: 'I study English at night.', exampleTranslation: 'Tôi học tiếng Anh vào ban đêm.' },
    { id: 'a2_10', word: 'Sleep', meaning: 'Ngủ', level: 'A2', topic: 'Routine', exampleSentence: 'He sleeps 8 hours a day.', exampleTranslation: 'Anh ấy ngủ 8 tiếng một ngày.' },

    // Topic: Shopping
    { id: 'a2_11', word: 'Buy', meaning: 'Mua', level: 'A2', topic: 'Shopping', exampleSentence: 'I want to buy a new shirt.', exampleTranslation: 'Tôi muốn mua một cái áo mới.' },
    { id: 'a2_12', word: 'Expensive', meaning: 'Đắt', level: 'A2', topic: 'Shopping', exampleSentence: 'This watch is too expensive.', exampleTranslation: 'Cái đồng hồ này quá đắt.' },
    { id: 'a2_13', word: 'Cheap', meaning: 'Rẻ', level: 'A2', topic: 'Shopping', exampleSentence: 'Vegetables are cheap in summer.', exampleTranslation: 'Rau củ rất rẻ vào mùa hè.' },
    { id: 'a2_14', word: 'Customer', meaning: 'Khách hàng', level: 'A2', topic: 'Shopping', exampleSentence: 'The customer is always right.', exampleTranslation: 'Khách hàng luôn đúng.' },
    { id: 'a2_15', word: 'Pay', meaning: 'Thanh toán', level: 'A2', topic: 'Shopping', exampleSentence: 'Can I pay by card?', exampleTranslation: 'Tôi có thể thanh toán bằng thẻ không?' },

    // === LEVEL B1 (Intermediate) ===
    // Topic: Technology
    { id: 'b1_1', word: 'Computer', meaning: 'Máy tính', level: 'B1', topic: 'Technology', exampleSentence: 'I use a computer for work.', exampleTranslation: 'Tôi dùng máy tính để làm việc.' },
    { id: 'b1_2', word: 'Software', meaning: 'Phần mềm', level: 'B1', topic: 'Technology', exampleSentence: 'You need to update the software.', exampleTranslation: 'Bạn cần cập nhật phần mềm.' },
    { id: 'b1_3', word: 'Internet', meaning: 'Mạng', level: 'B1', topic: 'Technology', exampleSentence: 'The internet connection is slow.', exampleTranslation: 'Kết nối mạng bị chậm.' },
    { id: 'b1_4', word: 'Device', meaning: 'Thiết bị', level: 'B1', topic: 'Technology', exampleSentence: 'Turn off your electronic device.', exampleTranslation: 'Tắt thiết bị điện tử của bạn.' },
    { id: 'b1_5', word: 'Screen', meaning: 'Màn hình', level: 'B1', topic: 'Technology', exampleSentence: 'Don\'t stare at the screen too long.', exampleTranslation: 'Đừng nhìn vào màn hình quá lâu.' },

    // Topic: Health
    { id: 'b1_6', word: 'Doctor', meaning: 'Bác sĩ', level: 'B1', topic: 'Health', exampleSentence: 'The doctor gave me medicine.', exampleTranslation: 'Bác sĩ đã đưa thuốc cho tôi.' },
    { id: 'b1_7', word: 'Healthy', meaning: 'Khỏe mạnh', level: 'B1', topic: 'Health', exampleSentence: 'Eating fruit keeps you healthy.', exampleTranslation: 'Ăn hoa quả giúp bạn khỏe mạnh.' },
    { id: 'b1_8', word: 'Exercise', meaning: 'Tập thể dục', level: 'B1', topic: 'Health', exampleSentence: 'Regular exercise is good for you.', exampleTranslation: 'Tập thể dục thường xuyên tốt cho bạn.' },
    { id: 'b1_9', word: 'Symptom', meaning: 'Triệu chứng', level: 'B1', topic: 'Health', exampleSentence: 'Fever is a symptom of the flu.', exampleTranslation: 'Sốt là một triệu chứng của bệnh cúm.' },
    { id: 'b1_10', word: 'Recover', meaning: 'Hồi phục', level: 'B1', topic: 'Health', exampleSentence: 'She recovered quickly from the surgery.', exampleTranslation: 'Cô ấy hồi phục nhanh sau ca phẫu thuật.' },

    // === LEVEL B2 (Upper Intermediate) ===
    // Topic: Environment
    { id: 'b2_1', word: 'Pollution', meaning: 'Ô nhiễm', level: 'B2', topic: 'Environment', exampleSentence: 'Air pollution is a serious problem.', exampleTranslation: 'Ô nhiễm không khí là vấn đề nghiêm trọng.' },
    { id: 'b2_2', word: 'Climate', meaning: 'Khí hậu', level: 'B2', topic: 'Environment', exampleSentence: 'Climate change affects everyone.', exampleTranslation: 'Biến đổi khí hậu ảnh hưởng đến mọi người.' },
    { id: 'b2_3', word: 'Recycle', meaning: 'Tái chế', level: 'B2', topic: 'Environment', exampleSentence: 'We should recycle plastic bottles.', exampleTranslation: 'Chúng ta nên tái chế chai nhựa.' },
    { id: 'b2_4', word: 'Sustainable', meaning: 'Bền vững', level: 'B2', topic: 'Environment', exampleSentence: 'Solar energy is a sustainable source.', exampleTranslation: 'Năng lượng mặt trời là nguồn bền vững.' },
    { id: 'b2_5', word: 'Species', meaning: 'Loài', level: 'B2', topic: 'Environment', exampleSentence: 'Many species are endangered.', exampleTranslation: 'Nhiều loài đang bị đe dọa tuyệt chủng.' },

    // Topic: Business
    { id: 'b2_6', word: 'Strategy', meaning: 'Chiến lược', level: 'B2', topic: 'Business', exampleSentence: 'We need a new marketing strategy.', exampleTranslation: 'Chúng ta cần một chiến lược marketing mới.' },
    { id: 'b2_7', word: 'Negotiate', meaning: 'Đàm phán', level: 'B2', topic: 'Business', exampleSentence: 'He tried to negotiate a better price.', exampleTranslation: 'Anh ấy cố gắng đàm phán mức giá tốt hơn.' },
    { id: 'b2_8', word: 'Investment', meaning: 'Sự đầu tư', level: 'B2', topic: 'Business', exampleSentence: 'Real estate is a safe investment.', exampleTranslation: 'Bất động sản là khoản đầu tư an toàn.' },
    { id: 'b2_9', word: 'Profit', meaning: 'Lợi nhuận', level: 'B2', topic: 'Business', exampleSentence: 'The company made a huge profit.', exampleTranslation: 'Công ty đã tạo ra lợi nhuận khổng lồ.' },
    { id: 'b2_10', word: 'Consumer', meaning: 'Người tiêu dùng', level: 'B2', topic: 'Business', exampleSentence: 'Consumer behavior involves choices.', exampleTranslation: 'Hành vi người tiêu dùng liên quan đến các lựa chọn.' },
];


// --- 2. HELPER FUNCTIONS TO GENERATE QUESTIONS ---

const getDistractors = (excludeItem: VocabItem, count: number = 3): string[] => {
    return VOCABULARY_DATABASE
        .filter(v => v.id !== excludeItem.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, count)
        .map(v => v.word);
};

const createMatchingQuestion = (id: string, items: VocabItem[]): Question => ({
    id,
    type: 'matching',
    prompt: 'Ghép từ tiếng Anh với nghĩa tiếng Việt',
    content: {
        pairs: items.map(item => ({ en: item.word, vn: item.meaning }))
    },
    correctAnswer: null
});

const createSpeakingQuestion = (id: string, item: VocabItem): Question => ({
    id,
    type: 'speaking',
    prompt: 'Nhấn vào micro và đọc to câu sau',
    content: {
        sentence: item.exampleSentence,
        translation: item.exampleTranslation,
        targetWord: item.word
    },
    correctAnswer: item.exampleSentence,
    context: `Focus on pronouncing "${item.word}" correctly.`
});

const createTranslationQuestion = (id: string, item: VocabItem): Question => {
    const sentenceWords = item.exampleSentence.replace(/[.,?!]/g, '').split(' ');
    const distractors = ['is', 'the', 'a', 'run', 'eat', 'very', 'good', 'make', 'do'].sort(() => 0.5 - Math.random()).slice(0, 4);
    const blocks = [...sentenceWords, ...distractors].sort(() => 0.5 - Math.random());

    return {
        id,
        type: 'translation',
        prompt: `Dịch câu: "${item.exampleTranslation}"`,
        content: {
            source: item.exampleTranslation,
            blocks: blocks
        },
        correctAnswer: sentenceWords,
        context: item.exampleSentence
    };
};

const createListeningQuestion = (id: string, item: VocabItem): Question => {
    const distractors = getDistractors(item, 3);
    const options = [item.word, ...distractors].sort(() => 0.5 - Math.random());

    return {
        id,
        type: 'listening',
        prompt: 'Nghe và chọn từ đúng',
        content: {
            audioText: item.word,
            options: options
        },
        correctAnswer: item.word
    };
};

const createFillBlankQuestion = (id: string, item: VocabItem): Question => {
    const regex = new RegExp(`\\b${item.word}\\b`, 'i');
    const parts = item.exampleSentence.split(regex);
    
    let sentenceParts: string[] = [];
    if (parts.length > 1) {
        parts.forEach((part, idx) => {
            sentenceParts.push(part);
            if (idx < parts.length - 1) sentenceParts.push("___");
        });
    } else {
        sentenceParts = [item.exampleSentence + " (Missing: " + item.meaning + ")", "___"];
    }

    const distractors = getDistractors(item, 3);
    const choices = [item.word, ...distractors].sort(() => 0.5 - Math.random());

    return {
        id,
        type: 'fill-blank',
        prompt: 'Chọn từ thích hợp để hoàn thành câu',
        content: {
            sentenceParts: sentenceParts,
            choices: choices
        },
        correctAnswer: item.word
    };
};

// --- 3. LESSON GENERATION ---
// Dynamically create lessons based on levels and topics

const generateLessons = (): Lesson[] => {
    const lessons: Lesson[] = [];
    
    // Group items by level and topic
    const grouped: Record<string, Record<string, VocabItem[]>> = {};

    VOCABULARY_DATABASE.forEach(item => {
        if (!grouped[item.level]) grouped[item.level] = {};
        const topic = item.topic || 'General';
        if (!grouped[item.level][topic]) grouped[item.level][topic] = [];
        grouped[item.level][topic].push(item);
    });

    let globalIndex = 0;

    ['A1', 'A2', 'B1', 'B2'].forEach((level) => {
        const levelTopics = grouped[level];
        if (!levelTopics) return;

        Object.keys(levelTopics).forEach((topic, topicIndex) => {
            const items = levelTopics[topic];
            const lessonId = `lesson-${level.toLowerCase()}-${topic.toLowerCase()}`;
            const questions: Question[] = [];

            // 1. Matching (Intro)
            if (items.length >= 4) {
                questions.push(createMatchingQuestion(`q-${lessonId}-match-1`, items.slice(0, 5)));
            }

            // 2. Mixed Types
            items.forEach((item, idx) => {
                // Ensure at least one question per word, vary types
                // Cycle types: 0: Translation, 1: Listening, 2: FillBlank, 3: Speaking
                const typeIndex = idx % 4;
                
                if (typeIndex === 0) questions.push(createTranslationQuestion(`q-${lessonId}-${idx}`, item));
                if (typeIndex === 1) questions.push(createListeningQuestion(`q-${lessonId}-${idx}`, item));
                if (typeIndex === 2) questions.push(createFillBlankQuestion(`q-${lessonId}-${idx}`, item));
                if (typeIndex === 3) questions.push(createSpeakingQuestion(`q-${lessonId}-${idx}`, item));
            });

             // 3. Matching (Review)
             if (items.length >= 5) {
                questions.push(createMatchingQuestion(`q-${lessonId}-match-2`, items.slice(0, 5).reverse()));
            }

            const shuffledQuestions = questions.sort(() => 0.5 - Math.random());

            // Visual Positioning
            const isLeft = topicIndex % 2 === 0;
            const xPos = isLeft ? -40 : 40;
            const yPos = globalIndex * 110; // Spacing

            lessons.push({
                id: lessonId,
                title: `${level}: ${topic}`,
                description: `Learn ${items.length} words about ${topic}`,
                icon: getTopicIcon(topic),
                color: getLevelColor(level),
                level: level as any,
                isLocked: globalIndex > 0, // Unlock first only logic for now
                isCompleted: false,
                position: { x: xPos, y: yPos },
                questions: shuffledQuestions
            });

            globalIndex++;
        });
    });

    return lessons;
};

const getTopicIcon = (topic: string) => {
    switch (topic.toLowerCase()) {
        case 'greetings': return 'handshake';
        case 'food': return 'restaurant';
        case 'family': return 'family_restroom';
        case 'travel': return 'flight';
        case 'routine': return 'schedule';
        case 'shopping': return 'shopping_bag';
        case 'technology': return 'computer';
        case 'health': return 'medical_services';
        case 'environment': return 'forest';
        case 'business': return 'work';
        default: return 'school';
    }
};

const getLevelColor = (level: string) => {
    switch (level) {
        case 'A1': return 'brand-green';
        case 'A2': return 'brand-blue';
        case 'B1': return 'brand-yellow';
        case 'B2': return 'brand-red';
        default: return 'brand-green';
    }
}

// Generate the lessons
export const LESSONS: Lesson[] = generateLessons();

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
    { id: '1', name: 'Minh Anh', xp: 2400, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Minh' },
    { id: '2', name: 'Sarah Jenkins', xp: 2100, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah' },
    { id: '3', name: 'New Learner', xp: 0, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Felix', isCurrentUser: true },
    { id: '4', name: 'Tuan Pham', xp: 950, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Tuan' },
    { id: '5', name: 'Emma Watson', xp: 800, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Emma' },
];
