// import { useSearchParams } from "react-router-dom";
import Header from '../components/Header';
import Button from '../components/Button';
import DiaryList from '../components/DiaryList.jsx';
import { useContext, useState } from 'react';
import { DiaryStateContext } from '../App.jsx';
import usePageTitle from '../hooks/usePageTitle.jsx';

const getMonthlyData = (pivotDate, data) => {
   const beginTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth(), 1, 0, 0, 0).getTime();
   const endTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1, 0, 23, 59, 59).getTime();
   
   return data.filter(
      (item) => 
         beginTime <= item.createdDate && item.createdDate <= endTime);
   };
   //Query String
   export default function Home() {
      const data = useContext(DiaryStateContext);
      // const [params, setParams] = useSearchParams();
      
      const [pivotDate, setPivotDate] = useState(new Date());
      
      const monthlyData = getMonthlyData(pivotDate, data);
      usePageTitle('감정일기장');
      
   const onIncreaseMonth = () => {
      setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1));
   };
   const onDecreaseMonth = () => {
      setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1));
   };
   return (
      <div>
         <Header
            title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
            leftChild={<Button onClick={onDecreaseMonth} text={'<'} />}
            rightChild={<Button onClick={onIncreaseMonth} text={'>'} />}
         />
         <DiaryList data={monthlyData}/>
      </div>
   );
}
