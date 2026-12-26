import { useState } from 'react'

export default function DescriptionDisclosure({
  id = 'description',
  children,
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <h2>
        <button
          type="button"
          className="disclosure-button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((isExpanded) => !isExpanded)}
        >
          Description
        </button>
      </h2>
      <div id={id} className="description" hidden={!expanded}>
        {children}
      </div>
    </>
  )
}
