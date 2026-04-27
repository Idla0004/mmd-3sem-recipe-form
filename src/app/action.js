"use server";
const action = async (prevState, formData) => {
  await new Promise((resolve) =>
    setTimeout(resolve, 1500),
  );
  const resname = formData.get(
    "recipename",
    "mealtype",
    "ingredients",
  );
  const textarea = formData.get(
    "recipedescription",
    "recipeinstruction",
  );
  const number = formData.get(
    "preptime",
    "cooktime",
    "servings",
  );

  try {
    const res = await fetch(
      "https://dummyjson.com/products/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: { resname },
          textarea: { textarea },
          number: { number },
        }),
      },
    );

    if (!res.ok) {
      return {
        success: false,
        message: "Opskriften kunne ikke gemmes",
      };
    }

    const data = await res.json();
    if (!resname || !textarea || !number) {
      return {
        success: false,
        message:
          "Alle opskriftens felter skal udfyldes!",
      };
    }
    return {
      success: true,
      message: `Opskriften ${resname} blev gemt`,
    };
  } catch (error) {
    return {
      success: false,
      message: "Noget gik galt",
    };
  }
};

export default action;
