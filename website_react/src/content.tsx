/**
 * All of the site's copy lives here, taken from the "VT Website" design
 * document. Edit this file to change wording; the components only handle
 * layout and styling.
 */
import type { ReactNode } from "react";

export const CONTACT_EMAIL = "vthompson@vivianethompson.com";

export const site = {
  name: "Viviane Thompson",
  credential: "CPA",
  title: "Personal Finance Questions Answered",
  tagline: "Planning for Success",
};

/** The boilerplate disclaimers visitors have probably seen elsewhere. */
export const disclaimers = [
  "Consult an attorney or tax professional regarding your specific situation.",
  "Consult a qualified tax professional or financial advisor for guidance specific to your situation.",
];

/** Where the extra mortgage payment analysis page is served. */
export const EXTRA_PAYMENT_PATH = "/extra-mortgage-payment/";
/** Where the RMD calculator page is served. */
export const RMD_PATH = "/rmd-calculator/";

export type Question = {
  text: ReactNode;
  /** Optional button shown under the question, e.g. a link to a worked analysis. */
  action?: { label: string; href: string };
};

/**
 * The questions, in order. Numbering matters: the first true story refers to
 * "question #6", so add new questions after it.
 */
export const questions: Question[] = [
  {
    text: <>How much are my RMDs and <strong>what amount in taxes should I withhold</strong>?</>,
    action: { label: "Calculate my RMD", href: RMD_PATH },
  },
  { text: <>I want to do <strong>Roth conversions</strong>. What’s the best strategy to save in taxes?</> },
  { text: <>How will I <strong>pay the taxes on my Roth conversions</strong>?</> },
  { text: <>How will Roth conversions affect my <strong>Medicare premiums</strong>?</> },
  { text: <>I want to plan for my retirement. How much do I <strong>need to save</strong>?</> },
  { text: <>Is it possible to pay <strong>no taxes in retirement</strong>? Yes! How do I do that?</> },
  { text: <>What order should I fund my retirement?</> },
  { text: <>How do I position my financial situation so that my <strong>heirs pay the least amount of taxes</strong>?</> },
  { text: <>Should I save in a regular <strong>IRA or Roth IRA</strong>?</> },
  { text: <>Should I save in a regular <strong>401(k) or Roth 401(k)</strong>?</> },
  { text: <>I want to <strong>buy a house</strong>. How do I do that?</> },
  {
    text: <>What are the pros and cons to make an <strong>extra payment on my mortgage</strong>?</>,
    action: { label: "Try it with your numbers", href: EXTRA_PAYMENT_PATH },
  },
  { text: <>I need to <strong>save money</strong>. How do I do that?</> },
  { text: <>I have <strong>credit card debt</strong> and want to pay it down. I have heard of various methods. Which method is best for me?</> },
  { text: <>How much can I <strong>spend in my retirement</strong> to not run out?</> },
  { text: <>Any <strong>other question</strong> that has to do with money and/or taxes</> },
];

/** Anchor id for a question, so other copy can link to it. */
export const questionId = (n: number) => `question-${n}`;

export const lifeChangingStory = {
  title: "Life Changing – True Story",
  intro:
    "Clients, 63 and 65 years old, came to me with a portfolio of about $3.5 million made up of mostly IRAs. They wanted to know: can they buy a new car?",
  mathSaidHeading: "Here is what the “math” said:",
  mathSaid: [
    "They could retire if they wanted: they had no idea they could",
    "They could buy a reasonably priced car",
    "They had a tax bomb inside their IRAs: they had no idea of the problem",
  ],
  happenedHeading: "Here is what happened:",
  happened: [
    <>Within 6 months, they had both retired with great relish and excitement</>,
    <>They bought a car and a grand piano</>,
    <>
      They did Roth conversions choosing to do them over 3 years using the scenarios created to
      manage the taxes and put themselves in the “no tax in retirement” position (see{" "}
      <a href={`#${questionId(6)}`}>question #6</a> above)
    </>,
  ] as ReactNode[],
};

export const fees = {
  heading: "How much will your service cost?",
  rate: "0.3%",
  quickAnswer: "The quick answer is 0.3% of the amount you are asking about.",
  single: {
    example:
      "For example, if you want to know how to turn a $1,000,000 IRA into a Roth, the fee would be $3,000. This would give you a personalized worksheet made for you:",
    worksheet: [
      "“Best” method based on your situation to minimize taxes",
      "Additional scenarios that may work better",
      "Taxes to pay in each of the above cases",
      "How to pay and when to pay the taxes",
    ],
  },
  multiple: {
    heading: "What if there are multiple issues?",
    example: (
      <>
        For example, you have an IRA that you want to turn into a Roth <u>and</u> you want to know
        what your budget should be not to run out of money. The fee would be 0.6% of the assets
        (0.3% for each issue).
      </>
    ),
  },
  question: {
    heading: "What if I only have a question?",
    summary:
      "The fee would be based on time spent, or I will give you an estimate before starting the work.",
    example: "For example: How much are my RMDs and what amount in taxes should I withhold?",
    startingAt: "$300",
  },
  whyDoTheMath:
    "Think about all the interest/penalties you will pay to the IRS if the RMD or withholdings are done wrong – probably much more than $300!",
};

export const rmdStory = {
  title: "RMD Almost Missed – True Story",
  facts: [
    "Client, 85, has $260,000 in personal IRAs at Vanguard",
    "His spouse has $912,000 in personal IRAs",
    "Spouse died in November 2025 (previous year)",
  ],
  /** Shown as worksheet line items: label on the left, amount on the right. */
  vanguard: { label: "Vanguard says: RMDs for client is", amount: "$18,200" },
  actual: {
    label: "However, the RMDs for 2026 should be",
    note: "to cover both the client’s and deceased spouse’s RMDs",
    amount: "$82,000",
  },
  penalty: {
    label: "If the client had issued $18K instead of $82K in RMDs, the potential excise penalty could have been",
    amount: "$16K",
    qualifier: "or more",
  },
};

export const closing = {
  scope:
    "Finally, I do NOT do taxes or any recurring tax/accounting work. I only work with clients who want some answers based on non-biased/math calculations and scenarios.",
  cta: "Want more info on how I can help answer your questions?",
};
