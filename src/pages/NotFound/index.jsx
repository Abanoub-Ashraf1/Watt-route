import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../../constants/routes";
import styles from "./NotFound.module.css";

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.wrapper}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 className={styles.title}>{t("common.notFoundTitle")}</h1>
      <p className={styles.message}>{t("common.notFoundMessage")}</p>
      <Link to={ROUTES.HOME} className={styles.homeLink}>
        {t("common.backHome")}
      </Link>
    </section>
  );
};

export default NotFoundPage;
