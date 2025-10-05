
// 1) vir token

import { SendMessageWhatsApp } from "../services/whatsappServices.js";



export const VerifToken = (req, res) => {

  try {

    const VERIFY_TOKEN = "my_secret_token123";

    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode && token) {
      if (mode == "subscribe" && token === VERIFY_TOKEN) {
        res.status(200).send(challenge);
      }
    } else {
      
      res.status(400).send();
    }

  } catch(err) {
    res.status(400).send(err);
    console.log(err)
  }
}



export const ReceivedMessage = (req, res) => {
  console.log("ReceivedMessage")
  try {

    let entry = req.body.entry[0]
    let changes = entry.changes[0].value
    let messages = changes.messages[0]
    console.log(messages)
    
    if (messages != "undefind") {
      let text = GetTextUser(messages);

      console.log(text);
      SendMessageWhatsApp("Every Thing Good " + text , messages.from);

    }

    //lt --port 3000
    res.send("EVENT_RECEIVED");
  } catch(e) {
    console.log(e);
    res.send("EVENT_RECEIVED");
  }

}


export function GetTextUser(messages) {
  
  let typeMessage = messages.type;
  let text = ""

  if (typeMessage == "text") {

    text = messages.text.body;

  } else if (typeMessage == "interactive"){

    let interactiveObject = messages["interactive"];
    let typeInteractive = interactiveObject["type"];

    if (typeInteractive == "button_reply") {
      text = (interactiveObject["button_reply"])["title"];
    } else if (typeInteractive == "list_reply") {
      text = (interactiveObject["list_reply"])["title"];
    } else {
      console.log("Not ")
    }
    
  } else {
    
  }
  return text;
}