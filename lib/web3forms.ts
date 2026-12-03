export type Web3FormsType = "booking" | "contact" | "driver";

const ACCESS_KEY = "d7803011-82d4-497f-ab9e-616ba54aa211";
const ENDPOINT = "https://api.web3forms.com/submit";

export async function submitWeb3Forms(
  type: Web3FormsType,
  fields: Record<string, unknown> | FormData
): Promise<void> {
  let body: BodyInit;

  if (fields instanceof FormData) {
    const formData = new FormData();
    fields.forEach((value, key) => formData.append(key, value));
    formData.append("access_key", ACCESS_KEY);
    formData.append("subject", `New ${type} form submission - Health Express`);
    formData.append("from_name", "Health Express Website");
    formData.append("formType", type);
    body = formData;
  } else {
    body = JSON.stringify({
      ...fields,
      access_key: ACCESS_KEY,
      subject: `New ${type} form submission - Health Express`,
      from_name: "Health Express Website",
      formType: type,
    });
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers:
      fields instanceof FormData
        ? { Accept: "application/json" }
        : { "Content-Type": "application/json", Accept: "application/json" },
    body,
  });
  const result: unknown = await response.json().catch(() => null);

  if (
    !response.ok ||
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    result.success !== true
  ) {
    const message =
      typeof result === "object" &&
      result !== null &&
      "message" in result &&
      typeof result.message === "string"
        ? result.message
        : `Form submission failed (HTTP ${response.status}). Please try again.`;
    throw new Error(message);
  }
}
