const imageInput = document.getElementById('image-input');
const outputCanvas = document.getElementById('output-canvas');
const downloadLink = document.getElementById('download-link');
const mergeHorizontalBtn = document.getElementById('merge-horizontal-btn');
const mergeVerticalBtn = document.getElementById('merge-vertical-btn');
const fileList = document.getElementById('file-list');

let images = [];

imageInput.addEventListener('change', () => {
    const files = imageInput.files;
    if (files.length === 0) {
        return;
    }

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const listItem = document.createElement('li');
        listItem.textContent = file.name;
        fileList.appendChild(listItem);

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.src = e.target.result;
            img.onload = () => {
                images.push(img);
            };
        };
        reader.readAsDataURL(file);
    }
});

mergeHorizontalBtn.addEventListener('click', () => {
    if (images.length < 2) {
        alert('Please select at least 2 images to merge.');
        return;
    }
    mergeHorizontally(images);
});

mergeVerticalBtn.addEventListener('click', () => {
    if (images.length < 2) {
        alert('Please select at least 2 images to merge.');
        return;
    }
    mergeVertically(images);
});

function mergeHorizontally(images) {
    let totalWidth = 0;
    let maxHeight = 0;
    for (const img of images) {
        totalWidth += img.width;
        if (img.height > maxHeight) {
            maxHeight = img.height;
        }
    }

    outputCanvas.width = totalWidth;
    outputCanvas.height = maxHeight;
    const ctx = outputCanvas.getContext('2d');

    let currentX = 0;
    for (const img of images) {
        ctx.drawImage(img, currentX, 0);
        currentX += img.width;
    }

    downloadLink.href = outputCanvas.toDataURL('image/jpeg');
    downloadLink.download = 'merged_horizontal.jpg';
    downloadLink.style.display = 'block';
}

function mergeVertically(images) {
    let totalHeight = 0;
    let maxWidth = 0;
    for (const img of images) {
        totalHeight += img.height;
        if (img.width > maxWidth) {
            maxWidth = img.width;
        }
    }

    outputCanvas.width = maxWidth;
    outputCanvas.height = totalHeight;
    const ctx = outputCanvas.getContext('2d');

    let currentY = 0;
    for (const img of images) {
        ctx.drawImage(img, 0, currentY);
        currentY += img.height;
    }

    downloadLink.href = outputCanvas.toDataURL('image/jpeg');
    downloadLink.download = 'merged_vertical.jpg';
    downloadLink.style.display = 'block';
}