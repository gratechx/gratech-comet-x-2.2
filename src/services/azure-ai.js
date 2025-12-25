import { AzureOpenAI } from "openai";

const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const apiKey = process.env.AZURE_OPENAI_KEY;
const deploymentName = "gpt-4o";
const apiVersion = "2024-10-21";

if (!endpoint || !apiKey) {
  console.error('❌ Missing Azure OpenAI credentials!');
  console.error('   AZURE_OPENAI_ENDPOINT:', endpoint ? '✅' : '❌');
  console.error('   AZURE_OPENAI_KEY:', apiKey ? '✅' : '❌');
}

const client = endpoint && apiKey ? new AzureOpenAI({
  endpoint,
  apiKey,
  deployment: deploymentName,
  apiVersion
}) : null;

export async function chat(messages) {
  if (!client) {
    return {
      success: false,
      error: 'Azure OpenAI client not configured'
    };
  }

  try {
    console.log('🤖 Calling Azure OpenAI GPT-4o...');
    
    const result = await client.chat.completions.create({
      model: deploymentName,
      messages: messages,
      max_tokens: 4096,
      temperature: 0.7,
    });

    console.log('✅ Response received:', result.choices[0].message.content.substring(0, 50) + '...');

    return {
      success: true,
      response: result.choices[0].message.content,
      model: deploymentName,
      usage: result.usage,
    };
  } catch (error) {
    console.error('❌ Azure OpenAI Error:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
}
