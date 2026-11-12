import OpenAI from "openai";

const openai = new OpenAI();

async function callOpenAIWIthTools() {
  const context: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    {
      role: "system",
      content:
        "You are a helpful assistant that gives information about the time of day and order status",
    },
    {
      role: "user",
      content: "What is teh status of order 12345",
    },
  ];

  function getTimeOfTheDay() {
    return "20:00";
  }

  function getOrderStatus(orderId: string) {
    console.log(`Getting status of order ${orderId}`)
    const parsedOrderId = parseInt(orderId);

    if (parsedOrderId % 2 === 0) {
      return "In Progress";
    }

    return "Completed";
  }

  function findFlights(origin: string, destination: string){
        return 'No Flights'
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: context,
    tools: [
      {
        type: "function",
        function: {
          name: "getTimeOfTheDay",
          description: "Get the time of the day",
        },
      },
      {
        type: "function",
        function: {
          name: "getOrderStatus",
          description: "Get order status based on order id",
          parameters: {
            type: "object",
            properties: {
              orderId: {
                type: "string",
                description: "The id of the order to get the status of",
              },
            },
            required: ["orderId"],
          },
        },
      },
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
    ],
    tool_choice: "auto", // the engine will decide which tool to use
  });

  const willInvokeFunction = response.choices[0].finish_reason === "tool_calls";
  const toolCall = response.choices[0].message.tool_calls?.[0];

  if (willInvokeFunction && toolCall && toolCall.type === "function") {
    const toolName = toolCall.function.name;

    if (toolName === "getTimeOfTheDay") {
      const toolResponse = getTimeOfTheDay();
      context.push(response.choices[0].message);
      context.push({
        role: "tool",
        content: toolResponse,
        tool_call_id: toolCall.id,
      });
    }

    if (toolName === "getOrderStatus") {
      const argument = toolCall.function.arguments;
      const parseArgument = JSON.parse(argument);
      const toolResponse = getOrderStatus(parseArgument.orderId);
      context.push(response.choices[0].message);
      context.push({
        role: "tool",
        content: toolResponse,
        tool_call_id: toolCall.id,
      });
    }

        if (toolName === "getOrderStatus") {
      const argument = toolCall.function.arguments;
      const parseArgument = JSON.parse(argument);
      const toolResponse = getOrderStatus(parseArgument.orderId);
      context.push(response.choices[0].message);
      context.push({
        role: "tool",
        content: toolResponse,
        tool_call_id: toolCall.id,
      });
    }
  }

  //   console.log("response", response.choices[0].message.content);

  const secondResponse = await openai.chat.completions.create({
    model: "gpt-6-luna",
    messages: context,
  });

  console.log("secondResponse", secondResponse.choices[0].message.content);
}

callOpenAIWIthTools();
