import https from 'https'

export function SendMessageWhatsApp(textRes, number) {

  console.log(textRes)
  console.log(number)

  const data = JSON.stringify({

    "messaging_product": "whatsapp",    
    "to": number,
    "type": "text",
    "text": {
        "body": textRes
    }
  })

  console.log(data);

  const options = {
    hots: "graph.facebook.com",
    path: "/v22.0/824569314068053/messages",
    method: "POST",
    body: data,
    headers: {
      "content-type": "Application/json",
      Authorization: "Bearer "+ process.env.TOKEN
    }
  }

  console.log(process.env.TOKEN);

  const req = https.request(options, res => {
    res.on("data", d => {
      process.stdout.write(d);
    })
  })

  req.on("error", err => {console.log(err)});
  req.write(data);
  req.end();
}