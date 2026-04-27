"use client";
import action from "@/app/action";
import Form from "next/form";
import { useActionState } from "react";

const MyForm = () => {
  const [state, resAction, isPending] =
    useActionState(action, {
      message: "",
    });
  return (
    <>
      <Form
        action={resAction}
        className="flex flex-col justify-start mb-3 mt-10 mx-auto gap-5"
      >
        <section className="my-3">
          <h1 className="text-3xl text-background font-medium">
            Upload your own recipe!
          </h1>
          <div className=" w-fit pt-3 font-bold rounded-lg text-2xl">
            {state && state.message}
          </div>
        </section>
        <section className=" bg-(--section-two-bg) text-foreground px-10 max-w-350 min-w-300 rounded-[15px] shadow-[7px_9px_4px_rgba(0,0,0,0.25)]">
          <div className="flex flex-col justify-center my-10">
            <label className="text-lg text-foreground font-semibold mb-3">
              Add your recipes name
            </label>
            <input
              name="recipename"
              type="text"
              placeholder="Recipe name"
              className="text-xl px-1 py-1 mb-5 text-start border-b border-foreground outline-none text-foreground focus:ring-1 focus:ring-foreground focus:rounded-lg w-fit"
            />
            <div className="flex flex-row gap-10 rounded-md text-background justify-between items-start">
              <div className="flex flex-col pb-3 text-foreground ">
                <label className="text-lg text-foreground font-semibold mb-3">
                  Description
                </label>
                <textarea
                  name="recipedescription"
                  type="textarea"
                  placeholder="Recipe description"
                  className="text-xl px-1 py-1 mb-5 text-start border-b border-foreground outline-none text-foreground focus:ring-1 focus:ring-foreground focus:rounded-lg"
                  rows={8}
                  cols={40}
                />
              </div>
            </div>
            <label className="text-lg text-foreground font-semibold mb-4">
              Add prep time, cook time, servings
              and mealtype
            </label>
            <div className="flex gap-10 justify-between mb-4">
              <div className="flex gap-2 items-center">
                <input
                  name="preptime"
                  type="number"
                  placeholder="Prepping time"
                  className="text-xl px-1 py-1 mb-5 text-start items-center border-b border-foreground outline-none text-foreground focus:ring-1 focus:ring-foreground focus:rounded-lg w-fit"
                />{" "}
                <p>Minutes</p>
              </div>
              <div className="flex gap-2 items-center">
                <input
                  name="cooktime"
                  type="number"
                  placeholder="Cooking time"
                  className="text-xl px-1 py-1 mb-5 text-start items-center border-b border-foreground outline-none text-foreground focus:ring-1 focus:ring-foreground focus:rounded-lg w-fit"
                />{" "}
                <p>Minutes</p>
              </div>
              <div className="flex gap-2 items-center">
                <input
                  name="servings"
                  type="number"
                  placeholder="Servings"
                  className="text-xl px-1 py-1 mb-5 text-start items-center border-b border-foreground outline-none text-foreground focus:ring-1 focus:ring-foreground focus:rounded-lg w-fit"
                />{" "}
                <p>Servings</p>
              </div>
              <input
                name="mealtype"
                type="text"
                placeholder="Meal type"
                className="text-xl px-1 py-1 mb-5 text-start items-center border-b border-foreground outline-none text-foreground focus:ring-1 focus:ring-foreground focus:rounded-lg w-fit"
              />
            </div>
            <div className="grid grid-cols-2 gap-8 pb-10">
              <div className="flex flex-col bg-(--section-three-bg) px-5 py-5 rounded-md ">
                <label className="text-lg text-background font-semibold mb-3">
                  Add ingredients:
                </label>
                <input
                  name="ingredients"
                  type="text"
                  placeholder="Ingredients"
                  className="border border-background rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-background text-background"
                />
              </div>
              <div className="flex flex-col flex-wrap bg-(--section-four-bg) px-5 py-5 rounded-md text-background outline-1">
                <label className="text-lg text-background font-semibold mb-3">
                  Add instructions:
                </label>
                <textarea
                  name="recipeinstruction"
                  type="textarea"
                  placeholder="Instructions"
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-foreground focus:rounded-lg"
                />
              </div>
            </div>
            <button
              type="submit"
              className="bg-foreground hover:bg-(--section-three-bg) text-background font-semibold rounded px-4 py-2 transition self-end w-fit cursor-pointer"
            >
              {isPending
                ? "Submitting..."
                : "Submit"}
            </button>
          </div>
        </section>
      </Form>
    </>
  );
};

export default MyForm;
