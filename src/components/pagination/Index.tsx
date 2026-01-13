import Pagination from 'react-bootstrap/Pagination';
const ListPagination: React.FC = () => {
  return (
    <div className="my-pagination">
        <Pagination>
            <div className="pagination-input"><input className='form-control' value="1" type='number' /></div>
            <span className="number-of-page">of 30</span>
            <Pagination.Prev disabled/>
            <Pagination.Next />
        </Pagination>
    </div>
  );
};

export default ListPagination;
