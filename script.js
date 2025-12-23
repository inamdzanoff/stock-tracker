async function getStock() {
    let symbol = document.getElementById("symbol").value;
    let apiKey = "2EBU8FHBL537OT0Z";
  
    let url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;
    let res = await fetch(url);
    let data = await res.json();
  
    let price = data["Global Quote"]["05. price"];
    document.getElementById("price").innerText =
      `${symbol} price: $${price}`;
  }
  