<?php

namespace App\Consts;

// usersで使う定数
class CompanyConsts
{
  public const COMPANY_NO_RECRUIT = 1;
  public const COMPANY_NO_PRIVACY = 2;
  public const COMPANY_NO_ABOUT = 3;
  public const COMPANY_NO = [
    'recruit' => self::COMPANY_NO_RECRUIT,
    'privacy' => self::COMPANY_NO_PRIVACY,
    'about' => self::COMPANY_NO_ABOUT,
  ];
}
