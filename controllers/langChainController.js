import openAiModale from "../ai_modals/openAiModale.js";


const invokeRequest = async(req, res) => {
  const userQuestion = req.body;
  console.log(userQuestion?.message);

  try {
    const result = await openAiModale.invoke(userQuestion?.message);
    console.log(result);
    res.status(200).send({ answer: result });
  } catch (error) {
    if (error.message.includes("429")) {
      res.status(429).send({
        error:
          "You exceeded your current quota, please check your plan and billing details.",
      });
    } else {
      res.status(500).send({ error: "An unexpected error occurred." });
    }
  }
};

const promptTemplateRequest = async (req, res) => {
    const userQuestion = req.body;
    console.log(userQuestion?.message);

    try {
        const result = await openAiModale.invoke(userQuestion?.message);
        console.log(result);
        res.status(200).send({ answer: result });
    } catch (error) {
        if (error.message.includes("429")) {
            res.status(429).send({
                error:
                    "You exceeded your current quota, please check your plan and billing details.",
            });
        } else {
            res.status(500).send({ error: "An unexpected error occurred." });
        }
    }
};

const outputParserRequest = async (req, res) => {
    const userQuestion = req.body;
    console.log(userQuestion?.message);

    try {
        const result = await openAiModale.invoke(userQuestion?.message);
        console.log(result);
        res.status(200).send({ answer: result });
    } catch (error) {
        if (error.message.includes("429")) {
            res.status(429).send({
                error:
                    "You exceeded your current quota, please check your plan and billing details.",
            });
        } else {
            res.status(500).send({ error: "An unexpected error occurred." });
        }
    }
};



export { invokeRequest, promptTemplateRequest, outputParserRequest };