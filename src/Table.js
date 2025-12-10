
import { useState } from "react";
import TableRow from "./TableRow";
function Table({ FIRSTNum }) {
 const [Num, setNum] = useState(FIRSTNum);

function Table() {
  setNum((prevNum) => (prevNum % 1000000) + 1);
  }

  return (
 <div className="bg-white p-6">
 <button
   onClick={Table}
 className="px-4 py-2 border-2 rounded-lg bg-indigo-700 text-white"
 >
Next
</button>
 <div className="space-y-2">
 <TableRow number={Num} index={1} />
 <TableRow number={Num} index={2} />
<TableRow number={Num} index={3} />
    <TableRow number={Num} index={4} />
      </div>
    </div>
  );
}

export default Table;