

import { log } from 'console';
import path from 'path';
import fs from 'fs';
import os from 'os';
const filePath = path.join("documents", "reports", "students.csv");
console.log(filePath);

const fileName = path.basename(filePath);
console.log(fileName);

const folderName = path.dirname(filePath);
console.log(folderName);

const extensionName = path.extname(filePath);
console.log(extensionName);

const folderPath = path.join("documents", "reports");
console.log("folder created");

const filesPath = path.join(folderPath, "student.txt");
console.log("file created");


fs.mkdir(folderPath, { recursive: true }, () => {
    console.log("folder made");
});
   
fs.writeFile(filesPath, "Name: Sriakash\n", { flag: "w" }, (err) => {
        if (err) {
            console.log(err);
            return;
        }});
         console.log("file written");

     
fs.readFile(filesPath, "utf-8", (err, data) => {
        if (err) {
            console.log(err);
            return;
            console.log("Initial Content:");
        console.log(data);
        } });
        

          
fs.appendFile(filesPath, "Course: MERN\n", (err) => {
        if (err) {
            console.log(err);
            return;
            }});
        console.log("data appended");

fs.readFile(filesPath, "utf-8", (err, updatedData) => {
        if (err) {
            console.log(err);
            return;
             console.log("Updated Content:");
        console.log(updatedData);
            }  });
       

                  
fs.unlink(filesPath, (err) => {
        if (err) {
            console.log(err);
            return;
        }});
    console.log("file deleted");
                    
const platform = os.platform();
console.log("Platform:", platform);

const machineName = os.hostname();
console.log("Machine Name:", machineName);

const homeDirectory = os.homedir();
console.log("Home Directory:", homeDirectory);

const totalRAM = (os.totalmem() / (1024 ** 3)).toFixed(2);
console.log("Total RAM:", totalRAM, "GiB");

const freeRAM = (os.freemem() / (1024 ** 3)).toFixed(2);
console.log("Free RAM:", freeRAM, "GiB");
