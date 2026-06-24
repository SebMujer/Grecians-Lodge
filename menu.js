

img = document.getElementsByClassName('menu-image');
for (i=0; i<img.length; i++){
    img[i].setAttribute('onmouseover', 'enlargeImage(this)');
    img[i].setAttribute('onmouseout', 'resetImage(this)');

}

function enlargeImage(x){
    console.log('Enlarge image!');
    x.setAttribute('style', 'transform: scale(1.5); border-radius: 20px');
}

function resetImage(x){
    console.log('reset image!');
    x.setAttribute('style', 'transform: scale(1); border-radius: 15px')
}

style="width: 100%; height: 220px; border-radius: 15px; object-fit: cover; margin-bottom: 15px; "

img2 = document.getElementsByClassName('menu-image-2');
for (i=0; i<img2.length; i++){
    img2[i].setAttribute('onmouseover', 'enlargeImage2(this)');
    img2[i].setAttribute('onmouseout', 'resetImage2(this)');

}

function enlargeImage2(x){
    console.log('Enlarge image!');
    x.setAttribute('style', 'width: 125%; height: 280px; border-radius: 15px; object-fit: cover; margin-bottom: 15px;');
}

function resetImage2(x){
    console.log('reset image!');
    x.setAttribute('style', 'width: 100%; height: 220px; border-radius: 15px; object-fit: cover; margin-bottom: 15px;')
}