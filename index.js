// Algorithm
// take data with inquire 
// generate name.txt i name.png QR code

import inquirer from 'inquirer';
import fs from "node:fs"; // do tworzenia plików
import qr from 'qr-image';

async function takeInput(){
const answers1 = await inquirer.prompt([
    {
        type: "input",
        name: "folder",
        message: "Enter folder name...."
    }])

const answers2 = await inquirer.prompt([
    {
        type: "input",
        name: "web",
        message: "Enter website www...."
    }])

  const ob = await {web: answers2.web, name: answers1.folder}  
  //console.log(ob.web + " " + ob.name);
  return ob;
}


function generateQRcode(data){
    //generate QR code 
    const web = data.web;
    const folder = data.name;

    let qr_svg = qr.image(web, {ec_level: 'Q', type: 'svg', size: `2`});
    qr_svg.pipe(fs.createWriteStream(`QR\\${folder}\\${folder}.svg`));

    let svg_string = qr.imageSync(web, {type: 'svg'});

    
     
}


function generateTXTfile(data){
    //generuje folder QR
    const web = data.web;
    const folder = data.name;
    try {
    if (!fs.existsSync("QR")) {
    fs.mkdirSync("QR");
   }
    } catch (err) {
    console.log("error-folder-creation_1")
    console.error(err);
    }


    //generuje podfolder
    try {
    if (!fs.existsSync(`QR\\${folder}`)) {
    fs.mkdirSync(`QR\\${folder}`);
  }
    } catch (err) {
    console.log("error-folder-creation_2")
    console.error(err);
    }
    
    fs.writeFile(`QR\\${folder}\\${folder}.txt`, web, 
        (err) => {
        if (err) throw err;
    console.log('The file has been created!');
})
}



async function QRandTXT(){
console.log('Hi, welcome to Node QR');
const website  = await takeInput();
//console.log("TEST: " + website);
generateTXTfile(website);
generateQRcode(website);

}

//wywołanie
QRandTXT();


// RSolutionsV
 