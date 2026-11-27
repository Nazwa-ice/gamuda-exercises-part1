import { useState, useEffect } from "react";

function NewsAggregator (){
    const [articles,setArticles]=useState([]);
    const [loading, setLoading]=useState(true);
    const [error,setError]=useState(null);

    useEffect(()=>{
        const fetchNews = async ()=>{
            try{
                setLoading(true);
                setError(null);
                const response = await fetch("https://noozra.com/api/articles?category=tech&limit=5");

                 if (!response.ok){
                     throw new Error(`Failed to fetch: ${response.status}`);
                }

                const news= await response.json();
                setArticles(news.articles);
            } catch (error){
                setError(error.message);
            }finally{
                setLoading(false);
        }
    };
        fetchNews();
    }, []);

    if (loading) return <div> Loading...</div>
    if (error) return <div> Error:{error}</div>
    if (!articles) return <div> No data available</div>

    return(
        <div>
            <h2> Latest News</h2>
            <ul>
                {articles.map((article,index)=>(
                    <li key={index}>{article.title}</li>
                ))}
            </ul>
        </div>
    );
}export default NewsAggregator;