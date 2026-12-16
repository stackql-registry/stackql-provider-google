--- 
title: iam
hide_title: false
hide_table_of_contents: false
keywords:
  - iam
  - policytroubleshooter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the iam resource in the google policytroubleshooter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>iam</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="iam" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.policytroubleshooter.iam" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#troubleshoot"><CopyableCode code="troubleshoot" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td></td>
    <td>Checks whether a principal has a specific permission for a specific resource, and explains why the principal does or doesn't have that permission. # IAM Permissions Policy Troubleshooter analyzes a principal's access based on the policies that the caller has permission to view: - **Allow policies:** Requires `..getIamPolicy` on the target resource specified in `access_tuple.full_resource_name` and on its ancestor resources (for example, `resourcemanager.projects.getIamPolicy` or `resourcemanager.organizations.getIamPolicy`). These permissions are included in the Security Reviewer role (`roles/iam.securityReviewer`). If the role binding contains certain elements (such as custom roles, conditions, service account principal sets, or Google Groups), additional read permissions may be required. - **Deny policies:** Requires `iam.denypolicies.get` and `iam.denypolicies.list` on the target resource and its ancestor resources. These permissions are included in the Deny Reviewer role (`roles/iam.denyReviewer`). - **Principal access boundary (PAB) policies:** Requires `iam.principalaccessboundarypolicies.get` on the organization whose principal set includes the principal. This permission is included in the Principal Access Boundary Policy Viewer role (`roles/iam.principalAccessBoundaryViewer`). Also requires organization-level permissions to view policy bindings for relevant principal sets. These permissions have the form `..searchPolicyBindings`, where `` is the principal set and `` is the service that owns the principal set (for example, `resourcemanager.projects.searchPolicyBindings` or `iam.workforcePools.searchPolicyBindings`). For more information, see [Required permissions for Policy Troubleshooter](https://cloud.google.com/policy-intelligence/docs/troubleshoot-access#required-permissions).</td>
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

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="troubleshoot"
    values={[
        { label: 'troubleshoot', value: 'troubleshoot' }
    ]}
>
<TabItem value="troubleshoot">

Checks whether a principal has a specific permission for a specific resource, and explains why the principal does or doesn't have that permission. # IAM Permissions Policy Troubleshooter analyzes a principal's access based on the policies that the caller has permission to view: - **Allow policies:** Requires `..getIamPolicy` on the target resource specified in `access_tuple.full_resource_name` and on its ancestor resources (for example, `resourcemanager.projects.getIamPolicy` or `resourcemanager.organizations.getIamPolicy`). These permissions are included in the Security Reviewer role (`roles/iam.securityReviewer`). If the role binding contains certain elements (such as custom roles, conditions, service account principal sets, or Google Groups), additional read permissions may be required. - **Deny policies:** Requires `iam.denypolicies.get` and `iam.denypolicies.list` on the target resource and its ancestor resources. These permissions are included in the Deny Reviewer role (`roles/iam.denyReviewer`). - **Principal access boundary (PAB) policies:** Requires `iam.principalaccessboundarypolicies.get` on the organization whose principal set includes the principal. This permission is included in the Principal Access Boundary Policy Viewer role (`roles/iam.principalAccessBoundaryViewer`). Also requires organization-level permissions to view policy bindings for relevant principal sets. These permissions have the form `..searchPolicyBindings`, where `` is the principal set and `` is the service that owns the principal set (for example, `resourcemanager.projects.searchPolicyBindings` or `iam.workforcePools.searchPolicyBindings`). For more information, see [Required permissions for Policy Troubleshooter](https://cloud.google.com/policy-intelligence/docs/troubleshoot-access#required-permissions).

```sql
EXEC google.policytroubleshooter.iam.troubleshoot 
@@json=
'{
"accessTuple": "{{ accessTuple }}"
}'
;
```
</TabItem>
</Tabs>
