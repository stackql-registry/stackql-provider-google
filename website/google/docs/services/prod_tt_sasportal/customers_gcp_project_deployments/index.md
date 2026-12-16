--- 
title: customers_gcp_project_deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - customers_gcp_project_deployments
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the customers_gcp_project_deployments resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>customers_gcp_project_deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="customers_gcp_project_deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.customers_gcp_project_deployments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="customers_list_gcp_project_deployments"
    values={[
        { label: 'customers_list_gcp_project_deployments', value: 'customers_list_gcp_project_deployments' }
    ]}
>
<TabItem value="customers_list_gcp_project_deployments">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="deployments" /></td>
    <td><code>array</code></td>
    <td>Optional. Deployments associated with the GCP project</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#customers_list_gcp_project_deployments"><CopyableCode code="customers_list_gcp_project_deployments" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td></td>
    <td>Returns a list of SAS deployments associated with current GCP project. Includes whether SAS analytics has been enabled or not.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="customers_list_gcp_project_deployments"
    values={[
        { label: 'customers_list_gcp_project_deployments', value: 'customers_list_gcp_project_deployments' }
    ]}
>
<TabItem value="customers_list_gcp_project_deployments">

Returns a list of SAS deployments associated with current GCP project. Includes whether SAS analytics has been enabled or not.

```sql
SELECT
deployments
FROM google.prod_tt_sasportal.customers_gcp_project_deployments
;
```
</TabItem>
</Tabs>
