function onbutton(){
    document.getElementById("bulb-img").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
    document.getElementById("cat-img").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
    document.getElementById("switch").textContent= "Switch Off";
    document.getElementById("onbutton").style.backgroundColor="white";
    document.getElementById("offbutton").style.backgroundColor="red";
}

function offbutton(){
    document.getElementById("bulb-img").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("cat-img").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
    document.getElementById("switch").textContent= "Switch On";
    document.getElementById("offbutton").style.backgroundColor="white";
    document.getElementById("onbutton").style.backgroundColor="green";


}