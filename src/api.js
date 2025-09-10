export async function addNumbers(numbers) {
    // If textarea is empty, send real empty string
    const payload = numbers.trim() === "" ? "" : numbers;
  
    const response = await fetch("http://127.0.0.1:5000/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ numbers: payload }),
    });
  
    return response.json();
  }
  