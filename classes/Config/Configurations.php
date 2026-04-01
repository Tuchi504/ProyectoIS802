<?php
class Configurations{
    public const MAX_FILE_SIZE = 50 * 1024 * 1024;
    public const MIN_IMG_WIDTH = 50;  
    public const MIN_IMG_HEIGHT = 50;
    public const ITEMS_PER_PAGE = 10;
    public const FORMATS_EVIDENCE = [
        'document' => ['pdf', 'doc', 'docx', 'txt', 'odf'],
        'image'    => ['jpg', 'jpeg', 'png', 'webp'],
        'video'    => ['mp4', 'webm', 'mov'],
        'audio'    => ['mp3', 'aac', 'ogg', 'm4a', 'wav', 'amr']
    ];
}