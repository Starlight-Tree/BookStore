<?php

namespace App\Repositories;

use App\Models\Company;

class CompanyRepository
{

    public function getCompanyDetail($company_no)
    {
        return Company::select('company.name', 'company.value', 'company.u_stamp as update_date')
            ->where('company.company_no', $company_no)
            ->first();
    }

}
