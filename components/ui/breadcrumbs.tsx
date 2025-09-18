import { cn } from "@/libs/utils";
import type { BreadcrumbItem } from "@/types";
import { Fragment } from "react";

function Breadcrumbs({
  breadcrumbs,
  className,
}: {
  breadcrumbs: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <>
      <div className={cn("breadcrumbs", className)}>
        <ul>
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <Fragment key={index}>
                {isLast ? (
                  <li>{item.title}</li>
                ) : (
                  <li>
                    <a href={item.href}>{item.title}</a>
                  </li>
                )}
              </Fragment>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default Breadcrumbs;
