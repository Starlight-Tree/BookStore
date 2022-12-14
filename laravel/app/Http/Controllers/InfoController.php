<?php

namespace App\Http\Controllers;

use App\Consts\CompanyConsts;
use App\Repositories\CompanyRepository;

class InfoController extends Controller
{
    protected $company_repository;

    public function __construct(CompanyRepository $company_repository)
    {
        $this->company_repository = $company_repository;
    }

    public function contact()
    {
        return view('company.contact');
    }

    public function about()
    {
        return $this->company(CompanyConsts::COMPANY_NO_ABOUT);
    }

    public function privacy()
    {
        return $this->company(CompanyConsts::COMPANY_NO_PRIVACY);
    }

    public function recruit()
    {
        return $this->company(CompanyConsts::COMPANY_NO_RECRUIT);
    }

    private function company($company_no)
    {
        $info = $this->company_repository->getCompanyDetail($company_no);

        if (is_null($info)) {
            abort(404);
        }

        return view('company.company',['info' => $info]);
    }
}
