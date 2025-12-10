
function TableRow({ number, index }) {
  return (
 <div className="py-1">
 {number} × {index} = {number * index}
    </div>
  );
}
export default  TableRow;