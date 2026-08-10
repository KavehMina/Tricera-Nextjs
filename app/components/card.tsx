import { Card } from "@/lib/models/card";
import { Menu } from "@mantine/core";
import { Dispatch, SetStateAction, useState } from "react";
import Image from "next/image";

type prop = {
  card: Card;
  setEditItem: Dispatch<SetStateAction<Card | null>>;
  setDeleteItem: Dispatch<SetStateAction<Card | null>>;
};
const CardItem = ({ card, setEditItem, setDeleteItem }: prop) => {
  const [isFlipped, setIsFlipped] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      className="card"
    >
      {isFlipped ? (
        <div className="back side">
          <Menu>
            <Menu.Target>
              <Image
                src={"/icons/dots.svg"}
                alt=""
                width={20}
                height={20}
                className="more-button"
              ></Image>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item
                rightSection={
                  <Image
                    src={"/icons/edit.svg"}
                    alt=""
                    width={24}
                    height={24}
                  ></Image>
                }
                onClick={() => {
                  setIsFlipped(false);
                  setEditItem(card);
                }}
              >
                Edit
              </Menu.Item>
              <Menu.Item
                rightSection={
                  <Image
                    src={"/icons/delete.svg"}
                    alt=""
                    width={24}
                    height={24}
                  ></Image>
                }
                onClick={() => {
                  setIsFlipped(false);
                  setDeleteItem(card);
                }}
              >
                Delete
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
          {card.back}
        </div>
      ) : (
        <div className="front side">{card.front}</div>
      )}
    </div>
  );
};

export default CardItem;
