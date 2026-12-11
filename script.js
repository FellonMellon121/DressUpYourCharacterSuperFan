console.log("JavaScript is linked and ready to go!");
var HairSelected = 0;
var ShirtSelected = 0;
var PantsSelected = 0;
// hair functions //

function HairOne() {
  document.getElementById("HairDisplay").src = "images/hair1.png";
  document.getElementById("my-click").play();
  ChooseHair = true;
  HairSelected = 1;
}

function HairTwo() {
  document.getElementById("HairDisplay").src = "images/hair2.png";
  document.getElementById("my-click").play();
  ChooseHair = true;
  HairSelected = 2;
}

function HairThree() {
  document.getElementById("HairDisplay").src = "images/hair3.png";
  document.getElementById("my-click").play();
  ChooseHair = true;
  HairSelected = 3;
}
// Shirt functions //
function ShirtOne() {
  document.getElementById("ShirtDisplay").src = "images/shirt1.png";
  document.getElementById("my-click").play();
  ChooseShirt = true;
  ShirtSelected = 1;
}

function ShirtTwo() {
  document.getElementById("ShirtDisplay").src = "images/shirt2.png";
  document.getElementById("my-click").play();
  ChooseShirt = true;
  ShirtSelected = 2;
}

function ShirtThree() {
  document.getElementById("ShirtDisplay").src = "images/shirt3.png";
  document.getElementById("my-click").play();
  ChooseShirt = true;
  ShirtSelected = 3;
}

// pants functions //
function PantsOne() {
  document.getElementById("PantsDisplay").src = "images/pants1.png";
  document.getElementById("my-click").play();
  ChoosePants = true;
  PantsSelected = 1;
}

function PantsTwo() {
  document.getElementById("PantsDisplay").src = "images/pants2.png";
  document.getElementById("my-click").play();
  ChoosePants = true;
  PantsSelected = 2;
}

function PantsThree() {
  document.getElementById("PantsDisplay").src = "images/pants3.png";
  document.getElementById("my-click").play();
  ChoosePants = true;
  PantsSelected = 3;
}

//Reset //
function Reset() {
  document.getElementById("HairDisplay").src = "images/body1.png";
  document.getElementById("ShirtDisplay").src = "images/body2.png";
  document.getElementById("PantsDisplay").src = "images/body3.png";

  // Clear selections
  HairSelected = 0;
  ShirtSelected = 0;
  PantsSelected = 0;

  document.getElementById("my-click").play();
}
function Complete() {
  if (ChooseHair == true && ChooseShirt == true && ChoosePants == true) {
    // Completed hair/head images
    if (HairSelected == 1) {
      document.getElementById("HairDisplay").src = "images/bodyhead1.png";
    }

    if (HairSelected == 2) {
      document.getElementById("HairDisplay").src = "images/bodyhead2.png";
    }

    if (HairSelected == 3) {
      document.getElementById("HairDisplay").src = "images/bodyhead3.png";
    }

    // Keep the selected shirt
    if (ShirtSelected == 1) {
      document.getElementById("ShirtDisplay").src = "images/midshirt1.png";
    }

    if (ShirtSelected == 2) {
      document.getElementById("ShirtDisplay").src = "images/midshirt2.png";
    }

    if (ShirtSelected == 3) {
      document.getElementById("ShirtDisplay").src = "images/midshirt3.png";
    }

    // Completed pants images
    if (PantsSelected == 1) {
      document.getElementById("PantsDisplay").src = "images/lowpants1.png";
    }

    if (PantsSelected == 2) {
      document.getElementById("PantsDisplay").src = "images/lowpants2.png";
    }

    if (PantsSelected == 3) {
      document.getElementById("PantsDisplay").src = "images/lowpants3.png";
    }
  }
}
