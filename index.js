const express = require("express");
require("dotenv").config();

const {
  generateFibonacci,
  checkPrime,
  computeLCM,
  computeHCF
} = require("./services/math.service");

const askAI = require("./services/ai.service");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3002;

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "harsimar0435.be23@chitkara.edu.in"
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const payload = req.body;
    const keys = Object.keys(payload);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        error: "Request must contain exactly one operation"
      });
    }

    const operation = keys[0];
    let data;

    switch (operation) {
      case "fibonacci":
        data = generateFibonacci(payload.fibonacci);
        break;

      case "prime":
        if (!Array.isArray(payload.prime)) {
          throw new Error("Invalid input for prime");
        }
        data = payload.prime.filter(checkPrime);
        break;

      case "lcm":
        data = computeLCM(payload.lcm);
        break;

      case "hcf":
        data = computeHCF(payload.hcf);
        break;

      case "AI":
        data = await askAI(payload.AI);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          error: "Invalid key"
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: "harsimar0435.be23@chitkara.edu.in",
      data
    });

  } catch (err) {
    res.status(500).json({
      is_success: false,
      error: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
