import { ViewTransition, type ReactNode } from "react";

const direction = { "nav-back": "page-back", filter: "none", default: "page-forward" };

/** Moves a whole page in and out in 3D. Use once per page, around a single element. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={direction} exit={direction} default="none">
      {children}
    </ViewTransition>
  );
}

/** Links a decision's card in the drawer with the same card on its own page. */
export function DecisionCardTransition({ id, children }: { id: string; children: ReactNode }) {
  return (
    <ViewTransition
      name={`decision-${id}`}
      share={{ filter: "card-move", default: "card-morph" }}
      update={{ filter: "card-move", default: "none" }}
      exit={{ filter: "card-drop", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** Slides the front of the drawer as filtering makes it shorter or taller. */
export function DrawerFrontTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition update={{ filter: "card-move", default: "none" }} default="none">
      {children}
    </ViewTransition>
  );
}
