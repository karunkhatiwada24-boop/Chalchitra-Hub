export default function MoodImage({ mood, size = 28 }) {
  return <img
    src={import.meta.env.BASE_URL + "icons/moods/" + mood + ".svg"}
    width={size}
    height={size}
    alt=""
    aria-hidden="true"
  />;
}
