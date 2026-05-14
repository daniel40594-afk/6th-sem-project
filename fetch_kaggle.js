const fs = require('fs');

async function fetchKaggle() {
    try {
        const res = await fetch("https://www.kaggle.com/datasets/uom220338n/personal-finance-dataset", {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
            }
        });
        const text = await res.text();
        fs.writeFileSync('kaggle_raw.html', text);

        // Attempt to extract Kaggle's injected state
        const states = ["__KAGGLE_INITIAL_STATE__", "KagglesInitialState", "initial_state"];
        for (const st of states) {
            const regex = new RegExp(`window\\.${st}\\s*=\\s*({.+?});\\s*<\\\\/script>`, 'si');
            const match = text.match(regex);
            if (match) {
                fs.writeFileSync('kaggle_state.json', match[1]);
                console.log(`Found ${st}`);
                return;
            }
        }
        console.log("Did not find initial state. HTML saved to kaggle_raw.html");
    } catch (e) {
        console.error(e);
    }
}

fetchKaggle();
