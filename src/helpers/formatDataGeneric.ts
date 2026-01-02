export const formDataGeneric = <T extends Record<string, any>>(
  data: T
): FormData => {
  const formData = new FormData();

  Object.keys(data).forEach((key) => {
    const k = key as keyof T;
    let value = data[k];

    if (value && typeof value === "object" && "uri" in value) {
      formData.append(k as string, value as any);
    } else if (value != null) {
      formData.append(k as string, String(value));
    }
  });

  return formData;
};
