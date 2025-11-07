function setup() {
createCanvas(1000, 1000); 
background('black');
}



function draw() {
  
  fill(mouseY, mouseX, 0);
  circle(mouseY, mouseX, 100, 100);
  
  fill(mouseX, 0, mouseY)
  if (width > 350) {
    rect(mouseX, mouseY, 350, mouseY);
  }
else if (length > 350){
    rect(mouseX, mouseY, mouseX, 350);

}
   else {
    
  fill(mouseX, 0, mouseY);
  rect(mouseX, mouseY, mouseX, mouseY);

  }
  
  


}
