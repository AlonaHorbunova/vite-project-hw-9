import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  const firstField = watch("firstField");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.formGroup}>
        <label className={styles.label}>First Field</label>
        <input
          className={styles.input}
          {...register("firstField", { required: true, minLength: 3 })}
        />
        {errors.firstField && (
          <span className={styles.error}>
            This field is required and must have at least 3 characters
          </span>
        )}
      </div>

      {firstField && firstField.length >= 3 && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Second Field</label>
          <input className={styles.input} {...register("secondField")} />
        </div>
      )}

      <button type="submit" className={styles.submitButton}>
        Submit
      </button>
    </form>
  );
};

export default DynamicForm;
