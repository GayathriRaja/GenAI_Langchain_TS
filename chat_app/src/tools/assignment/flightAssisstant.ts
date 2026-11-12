import OpenAI from "openai";

const openai = new OpenAI();

const context: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
  {
    role: "system",
    content:
      "You are a helpful assistant who will find flights and make reservations",
  },
];

async function callOpenAIWIthTools() {
  function findFlights(origin: string, destination: string): string[] {
    console.log("Getting available flights ........");

    if (origin == "CHN" && destination === "BLR") {
      return ["567 CHN to BLR"];
    } else if (origin == "MYS" && destination === "TRH") {
      return ["968 MYS to TRH"];
    }

    return ["66 FSFG"];
  }

  function reserveFlights(flightNumber: string): string | "FULLY_BOOKED" {
    console.log("Stay tuned doing a reservation ........");

    if (flightNumber.length > 7) {
      return "123456";
    }
    return "FULLY_BOOKED";
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: context,
    tools: [
      {
        type: "function",
        function: {
          name: "findFlights",
          description: "Find flights between 2 cities",
          parameters: {
            type: "object",
            properties: {
              origin: {
                type: "string",
                description: "orgin city",
              },
              destination: {
                type: "string",
                description: "destination city",
              },
            },
            required: ["origin", "destination"],
          },
        },
      },
      {
        type: "function",
        function: {
          name: "reserveFlights",
          description: "Reserve flights",
          parameters: {
            type: "object",
            properties: {
              flightNumber: {
                type: "string",
                description: "Flight Number",
              },
            },
            required: ["flightNumber"],
          },
        },
      },
    ],
    tool_choice: "auto", // the engine will decide which tool to use
  });

  const willInvokeFunction = response.choices[0].finish_reason === "tool_calls";
  const toolCall = response.choices[0].message.tool_calls?.[0];

  if (willInvokeFunction && toolCall && toolCall.type === "function") {
    const toolName = toolCall.function.name;

    if (toolName === "findFlights") {
      const argument = toolCall.function.arguments;
      const parseArgument = JSON.parse(argument);
      const toolResponse = findFlights(
        parseArgument.origin,
        parseArgument.destination,
      );
      context.push(response.choices[0].message);
      context.push({
        role: "tool",
        content: toolResponse.toString(),
        tool_call_id: toolCall.id,
      });

      console.log("toolResponse", toolResponse);
    }

    if (toolName === "reserveFlights") {
      const argument = toolCall.function.arguments;
      const parseArgument = JSON.parse(argument);
      const toolResponse = reserveFlights(parseArgument);
      context.push(response.choices[0].message);
      context.push({
        role: "tool",
        content: toolResponse,
        tool_call_id: toolCall.id,
      });
      console.log("toolResponse", toolResponse);
    }
  }
}

console.log("Hello from flight assistant chatbot!");
process.stdin.addListener("data", async function (input) {
  const userInput = input.toString().trim();
  context.push({
    role: "assistant",
    content: userInput,
  });
  await callOpenAIWIthTools();
});
