/** Direct question-and-answer pairs for a published draw, built from that draw's own data. */
import { hasFirstPrize, type Draw } from "./draws";
import { formatDate, formatWeekday } from "./i18n/format";
import { t } from "./i18n/t";
import type { Lottery } from "./lotteries";
import { getPrizeTiers } from "./prizes";
import { titleCase } from "./text";
import { BUMPER_START_MINUTES, DRAW_START_MINUTES, formatDrawTime, formatNumericDate } from "./time";
import type { FaqItem } from "@/sites/config";

export const buildResultFaq = (draw: Draw, lottery: Lottery): FaqItem[] => {
  const tiers = getPrizeTiers(draw);
  const first = tiers.find(({ key }) => key === "1st");
  const second = tiers.find(({ key }) => key === "2nd");
  const place = titleCase(draw.first.location);
  const values = {
    lottery: lottery.name,
    code: draw.draw_code,
    date: formatDate(draw.draw_date),
    weekday: formatWeekday(draw.draw_date),
    numeric: formatNumericDate(draw.draw_date),
    time: formatDrawTime(lottery.isBumper ? BUMPER_START_MINUTES : DRAW_START_MINUTES),
    ticket: first?.tickets[0],
    // Older rows may lack the amount; the catalog's first prize stands in.
    amount: first?.amount || lottery.jackpot,
    place,
  };
  return [
    ...(hasFirstPrize(draw) && first
      ? [
          {
            q: t("Which ticket won the {lottery} {code} 1st prize?", values),
            a: t(
              place
                ? "In the {lottery} {code} draw on {date}, ticket {ticket}, sold in {place}, won the 1st prize of {amount}."
                : "In the {lottery} {code} draw on {date}, ticket {ticket} won the 1st prize of {amount}.",
              values,
            ),
          },
        ]
      : []),
    ...(second
      ? [
          {
            q: t("Which ticket won the {lottery} {code} 2nd prize?", values),
            a:
              second.tickets.length === 1
                ? t("Ticket {ticket} won the 2nd prize of {amount}.", { amount: second.amount, ticket: second.tickets[0] })
                : t("The 2nd prize of {amount} went to {count} tickets each; all of them are in the result sheet above.", {
                    count: second.tickets.length,
                    amount: second.amount,
                  }),
          },
        ]
      : []),
    {
      q: t("Which day was the {lottery} {code} draw held?", values),
      a: t("At {time} on {weekday}, {date} ({numeric}), at Gorky Bhavan, Thiruvananthapuram.", values),
    },
    {
      q: t("How do I claim a {lottery} prize?", values),
      a: t(
        "Any authorised lottery agent in Kerala pays prizes of up to ₹5,000. For bigger prizes, hand in the signed original ticket with ID proof at the District Lottery Office, the Directorate of Kerala State Lotteries or a bank, within the claim period printed on the ticket.",
      ),
    },
  ];
};
