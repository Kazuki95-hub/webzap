'use cient';

export default function SearchBar() {
    return (
        <form>
            <input type="text"
                name="search"
                placeholder="映画を検索"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button type="submit">検索</button>
        </form>
    )
}