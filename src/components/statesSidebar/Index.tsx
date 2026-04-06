import { useEffect, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { Link, useParams } from "react-router-dom";
import { getStates } from "../../api/stateService";
import type { StateItem } from "../../api/stateService";

const StatesFilter: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [states, setStates] = useState<StateItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStates()
      .then(data => setStates(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading states...</p>;

  return (
    <div className="states-filter">
      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header>Electoral Books</Accordion.Header>
          <Accordion.Body>
            <ul className="states-list">
              {states.map(state => {
                const isActive = state.slug === slug;

                return (
                  <li
                    key={state.id}
                    className={isActive ? "active" : ""}
                  >
                    <Link to={`/state/${state.slug}`}>
                      <div className="name-with-icon">
                        <span className="icon">
                          <img
                            src={state.stateMap}
                            alt={state.name}
                            width={26}
                            height={26}
                          />
                        </span>
                        {state.name}
                      </div>
                      <span className="count">{state.bookCount}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
};

export default StatesFilter;