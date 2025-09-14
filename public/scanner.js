function initiateScanner() {
    let barcode = '';
    let interval;
    document.addEventListener('keydown', (e) => {
        if (interval) {
            clearInterval(interval);
        }
        if (e.code === 'Enter') {
            if (barcode) {
                getBarcode(barcode);
            }
            barcode = '';
            return;
        }
        if (e.key !== 'Shift') {
            barcode += e.key;
        }
        interval = setInterval(() => (barcode = ''), 200);
    });
}
const getBarcode = async (barcode) => {
    let szoveg = String(barcode).replace('ControlAltGraph', '');
    console.log(szoveg);
    let lastBarcode = document.querySelector('#last-barcode');
    lastBarcode.innerHTML += `<p>${szoveg}</p>`;

    const response = await fetch('/filebakiir', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nev: szoveg }),
    });

    const data = await response.json();
    console.log(data);
};

initiateScanner();
