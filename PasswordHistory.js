function PasswordHistory({
  history,
  setPassword,
}) {
  return (
    <div className="history">
      <h3>Password History</h3>

      {history.length === 0 ? (
        <p>No History</p>
      ) : (
        <ul>
          {history.map((item, index) => (
            <li
              key={index}
              onClick={() =>
                setPassword(item)
              }
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PasswordHistory;