export default function Pagination({
  activePage,
  setActivePage,
  total,
  pageSize,
}) {
  return (
    <div>
      <div className="join">
        <button
          disabled={activePage == 1 && true}
          onClick={() => {
            activePage > 1 && setActivePage(activePage - 1);
          }}
          className="join-item btn"
        >
          «
        </button>
        <button className="join-item btn">Page {activePage}</button>
        <button
          disabled={activePage >= Math.ceil(total / pageSize) ? true : false}
          onClick={() => {
            setActivePage(activePage + 1);
          }}
          className="join-item btn"
        >
          »
        </button>
      </div>
    </div>
  );
}
