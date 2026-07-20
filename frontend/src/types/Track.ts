export interface Track {
    id?: string;
    name: string;
    album: string;
    image: string | null;
    preview_url: string | null;
    external_urls: {
        spotify?: string;
    } | null;
}