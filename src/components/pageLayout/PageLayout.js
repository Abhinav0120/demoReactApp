import styles from "./PageLayout.module.css";
const PageLayout = ({children})=>{
    return(<>
        <div  className={styles.pageLayoutContainer}>
            {children}
        </div>
    </>)
}

export default PageLayout;