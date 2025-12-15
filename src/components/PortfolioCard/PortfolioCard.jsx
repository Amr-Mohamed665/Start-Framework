export default function PortfolioCard(props) {
  const item = props.carditem;
  const openTheModal = props.Modal_open;
  return (
    <div
      className="portfolio-item"
      onClick={function () {
        openTheModal(item);
      }}
    >
      <img src={item.image} alt="portfolio" />

      <div className="overlay">
        <i className="bi bi-plus display-1 text-white"></i>
      </div>
    </div>
  );
}
