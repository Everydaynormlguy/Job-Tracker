export const PageHeader = ({ eyebrow, title, description, action }) => (
  <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
    <div>
      <p className="text-sm font-semibold uppercase text-teal-200">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-normal text-white md:text-4xl">{title}</h1>
      {description ? <p className="mt-2 max-w-2xl text-white/62">{description}</p> : null}
    </div>
    {action}
  </div>
);
