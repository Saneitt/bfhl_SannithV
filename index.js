const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// YOUR PERSONAL DETAILS - CHANGE THESE TO YOUR INFO!
const USER_INFO = {
    full_name: "Sannith Vanamala", // Change to your name (lowercase with underscores)
    birth_date: "16012005", // Change to your birthdate ddmmyyyy
    email: "sannithvanamala@gmail.com", // Change to your email
    roll_number: "22BCE0937" // Change to your roll number
};

// Helper functions
function isNumber(str) {
    return !isNaN(str) && !isNaN(parseFloat(str)) && isFinite(str);
}

function isAlphabet(str) {
    return /^[A-Za-z]+$/.test(str);
}

function applyAlternatingCaps(str) {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str[i].toUpperCase();
        } else {
            result += str[i].toLowerCase();
        }
    }
    return result;
}

// Main processing function
function processData(inputArray) {
    const evenNumbers = [];
    const oddNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    let allAlphaChars = [];

    for (let item of inputArray) {
        const itemStr = String(item);
        
        if (isNumber(itemStr)) {
            const num = parseInt(itemStr);
            sum += num;
            
            if (num % 2 === 0) {
                evenNumbers.push(itemStr);
            } else {
                oddNumbers.push(itemStr);
            }
        } else if (isAlphabet(itemStr)) {
            alphabets.push(itemStr.toUpperCase());
            for (let char of itemStr) {
                allAlphaChars.push(char);
            }
        } else {
            specialCharacters.push(itemStr);
        }
    }

    const reversedAlphaChars = allAlphaChars.reverse().join('');
    const concatString = applyAlternatingCaps(reversedAlphaChars);

    return {
        is_success: true,
        user_id: USER_INFO.full_name + "_" + USER_INFO.birth_date,
        email: USER_INFO.email,
        roll_number: USER_INFO.roll_number,
        odd_numbers: oddNumbers,
        even_numbers: evenNumbers,
        alphabets: alphabets,
        special_characters: specialCharacters,
        sum: String(sum),
        concat_string: concatString
    };
}

// POST /bfhl endpoint
app.post('/bfhl', (req, res) => {
    try {
        if (!req.body || !req.body.data || !Array.isArray(req.body.data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: 'data' field must be an array"
            });
        }

        const result = processData(req.body.data);
        res.status(200).json(result);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// GET /bfhl endpoint
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Health check
app.get('/', (req, res) => {
    res.status(200).json({
        message: "VIT BFHL API is running!",
        endpoints: {
            post_bfhl: "/bfhl",
            get_bfhl: "/bfhl"
        }
    });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`Test your API at: http://localhost:${PORT}/bfhl`);
    });
}

module.exports = app;
